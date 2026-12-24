import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import express, { Request, Response } from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 8;

// Signing secret from environment or ephemeral in-memory random bytes (never hardcoded)
const SESSION_SIGNING_KEY =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

interface ClaimedAdminRecord {
  username: string;
  salt: string;
  hash: string;
}

// One-time claimed fallback hash used ONLY when process.env.ADMIN_PASSWORD is unset
let claimedAdmin: ClaimedAdminRecord | null = null;
const revokedTokenHashes = new Set<string>();
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function hashPassword(password: string, saltHex: string): Buffer {
  return crypto.scryptSync(password, Buffer.from(saltHex, 'hex'), 64);
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function getEnvAdminCredentials(): { username: string; password: string } | null {
  const envUser = process.env.ADMIN_USERNAME?.trim();
  const envPass = process.env.ADMIN_PASSWORD;
  if (envPass && envPass.length > 0) {
    return {
      username: envUser && envUser.length > 0 ? envUser : 'admin',
      password: envPass,
    };
  }
  return null;
}

function signToken(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      exp: Date.now() + TOKEN_TTL_MS,
      jti: crypto.randomBytes(12).toString('hex'),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function verifyToken(token: string): { username: string } | null {
  if (!token || typeof token !== 'string') return null;
  if (revokedTokenHashes.has(hashToken(token))) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_KEY)
    .update(payloadB64)
    .digest('base64url');

  if (!safeEqualStrings(sigB64, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    if (!parsed.sub || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return { username: parsed.sub };
  } catch {
    return null;
  }
}

function extractBearer(req: Request): string | null {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return null;
  const token = auth.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

function checkRateLimit(req: Request): { allowed: boolean; retryAfterSec?: number } {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return { allowed: true };
  }
  if (entry.count >= MAX_LOGIN_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count += 1;
  return { allowed: true };
}

function clearRateLimit(req: Request): void {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  loginAttempts.delete(ip);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Check whether admin credentials are configured via Secrets or first-run setup
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envCreds = getEnvAdminCredentials();
    if (envCreds) {
      res.json({ configured: true, mode: 'env' });
      return;
    }
    if (claimedAdmin) {
      res.json({ configured: true, mode: 'claimed' });
      return;
    }
    res.json({ configured: false, mode: 'unclaimed' });
  });

  // One-time bootstrap route: only works when env ADMIN_PASSWORD is unset AND nothing claimed yet
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (getEnvAdminCredentials() || claimedAdmin) {
      res.status(409).json({
        error: 'Admin credentials are already configured. Please sign in instead.',
      });
      return;
    }

    const rawUser = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const rawPass = typeof req.body?.password === 'string' ? req.body.password : '';

    if (rawUser.length < 3 || rawUser.length > 64) {
      res.status(400).json({ error: 'Username must be between 3 and 64 characters.' });
      return;
    }
    if (rawPass.length < 6 || rawPass.length > 128) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPassword(rawPass, salt).toString('hex');
    claimedAdmin = { username: rawUser, salt, hash };

    const token = signToken(rawUser);
    res.status(201).json({ token, username: rawUser, mode: 'claimed' });
  });

  // Server-side verified admin login
  app.post('/api/admin/login', (req: Request, res: Response) => {
    const rate = checkRateLimit(req);
    if (!rate.allowed) {
      res
        .status(429)
        .json({ error: `Too many sign-in attempts. Please wait ${rate.retryAfterSec}s.` });
      return;
    }

    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!username || !password) {
      res.status(400).json({ error: 'Enter both username and password.' });
      return;
    }

    // Configured process.env credentials always take precedence over claimed fallback hash
    const envCreds = getEnvAdminCredentials();
    if (envCreds) {
      const userOk = safeEqualStrings(username.toLowerCase(), envCreds.username.toLowerCase());
      const passOk = safeEqualStrings(password, envCreds.password);
      if (!userOk || !passOk) {
        res.status(401).json({ error: 'Invalid username or password.' });
        return;
      }
      clearRateLimit(req);
      const token = signToken(envCreds.username);
      res.json({ token, username: envCreds.username });
      return;
    }

    if (!claimedAdmin) {
      res.status(409).json({
        error: 'Admin account is not set up yet. Complete first-run setup first.',
      });
      return;
    }

    const userOk = safeEqualStrings(username.toLowerCase(), claimedAdmin.username.toLowerCase());
    const computedHash = hashPassword(password, claimedAdmin.salt);
    const storedHash = Buffer.from(claimedAdmin.hash, 'hex');
    const passOk =
      computedHash.length === storedHash.length && crypto.timingSafeEqual(computedHash, storedHash);

    if (!userOk || !passOk) {
      res.status(401).json({ error: 'Invalid username or password.' });
      return;
    }

    clearRateLimit(req);
    const token = signToken(claimedAdmin.username);
    res.json({ token, username: claimedAdmin.username });
  });

  // Verify Bearer token
  app.get('/api/admin/verify', (req: Request, res: Response) => {
    const token = extractBearer(req);
    const session = token ? verifyToken(token) : null;
    if (!session) {
      res.status(401).json({ authenticated: false });
      return;
    }
    res.json({ authenticated: true, username: session.username });
  });

  // Revoke current Bearer token
  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearer(req);
    if (token) {
      revokedTokenHashes.add(hashToken(token));
    }
    res.json({ ok: true });
  });

  // Reject unknown API routes with clean JSON 404
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Mount Vite middleware in development or serve built dist/ in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile) && indexFile.startsWith(distDir + path.sep)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

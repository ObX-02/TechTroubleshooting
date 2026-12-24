import crypto from 'crypto';
import {
  ApiRequest,
  ApiResponse,
  checkRateLimit,
  clearRateLimit,
  getClaimedAdmin,
  getEnvAdminCredentials,
  hashPassword,
  readJsonBody,
  safeEqualStrings,
  sendJson,
  signToken,
} from '../_lib/auth.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const rate = checkRateLimit(req);
  if (!rate.allowed) {
    sendJson(res, 429, {
      error: `Too many sign-in attempts. Please wait ${rate.retryAfterSec}s.`,
    });
    return;
  }

  const body = await readJsonBody(req);
  const username = typeof body.username === 'string' ? body.username.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password) {
    sendJson(res, 400, { error: 'Enter both username and password.' });
    return;
  }

  const envCreds = getEnvAdminCredentials();
  if (envCreds) {
    const userOk = safeEqualStrings(username.toLowerCase(), envCreds.username.toLowerCase());
    const passOk = safeEqualStrings(password, envCreds.password);
    if (!userOk || !passOk) {
      sendJson(res, 401, { error: 'Invalid username or password.' });
      return;
    }
    clearRateLimit(req);
    sendJson(res, 200, { token: signToken(envCreds.username), username: envCreds.username });
    return;
  }

  const claimed = getClaimedAdmin();
  if (!claimed) {
    sendJson(res, 409, {
      error: 'Admin account is not set up yet. Complete first-run setup first.',
    });
    return;
  }

  const userOk = safeEqualStrings(username.toLowerCase(), claimed.username.toLowerCase());
  const computedHash = hashPassword(password, claimed.salt);
  const storedHash = Buffer.from(claimed.hash, 'hex');
  const passOk =
    computedHash.length === storedHash.length && crypto.timingSafeEqual(computedHash, storedHash);

  if (!userOk || !passOk) {
    sendJson(res, 401, { error: 'Invalid username or password.' });
    return;
  }

  clearRateLimit(req);
  sendJson(res, 200, { token: signToken(claimed.username), username: claimed.username });
}

import crypto from 'crypto';
import {
  ApiRequest,
  ApiResponse,
  getClaimedAdmin,
  getEnvAdminCredentials,
  hashPassword,
  readJsonBody,
  sendJson,
  setClaimedAdmin,
  signToken,
} from '../_lib/auth.ts';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  if (getEnvAdminCredentials() || getClaimedAdmin()) {
    sendJson(res, 409, {
      error: 'Admin credentials are already configured. Please sign in instead.',
    });
    return;
  }

  const body = await readJsonBody(req);
  const rawUser = typeof body.username === 'string' ? body.username.trim() : '';
  const rawPass = typeof body.password === 'string' ? body.password : '';

  if (rawUser.length < 3 || rawUser.length > 64) {
    sendJson(res, 400, { error: 'Username must be between 3 and 64 characters.' });
    return;
  }
  if (rawPass.length < 6 || rawPass.length > 128) {
    sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
    return;
  }

  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPassword(rawPass, salt).toString('hex');
  setClaimedAdmin({ username: rawUser, salt, hash });

  const token = signToken(rawUser);
  sendJson(res, 201, { token, username: rawUser, mode: 'claimed' });
}

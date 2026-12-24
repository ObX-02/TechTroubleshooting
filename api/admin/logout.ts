import { ApiRequest, ApiResponse, extractBearer, revokeToken, sendJson } from '../_lib/auth.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  const token = extractBearer(req);
  if (token) {
    revokeToken(token);
  }
  sendJson(res, 200, { ok: true });
}

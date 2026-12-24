import {
  ApiRequest,
  ApiResponse,
  extractBearer,
  sendJson,
  verifyToken,
} from '../_lib/auth.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  const token = extractBearer(req);
  const session = token ? verifyToken(token) : null;
  if (!session) {
    sendJson(res, 401, { authenticated: false });
    return;
  }
  sendJson(res, 200, { authenticated: true, username: session.username });
}

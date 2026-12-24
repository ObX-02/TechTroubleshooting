import {
  ApiRequest,
  ApiResponse,
  getClaimedAdmin,
  getEnvAdminCredentials,
  sendJson,
} from '../_lib/auth.ts';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }
  if (getEnvAdminCredentials()) {
    sendJson(res, 200, { configured: true, mode: 'env' });
    return;
  }
  if (getClaimedAdmin()) {
    sendJson(res, 200, { configured: true, mode: 'claimed' });
    return;
  }
  sendJson(res, 200, { configured: false, mode: 'unclaimed' });
}

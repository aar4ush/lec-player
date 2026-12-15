// Cloudflare Workers entry: /api/dl -> streaming proxy (same code as api/dl.js), everything else -> static files
import dl from './api/dl.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/dl') return dl(request);
    return env.ASSETS.fetch(request);
  },
};

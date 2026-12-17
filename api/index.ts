import { handle } from '@hono/vercel';
import app from '../src/app.js';

// Vercel serverless entry — same Hono app as Bun.serve
const honoHandler = handle(app);

export default (request: Request) => {
  const url = new URL(request.url);
  const honoPath = url.searchParams.get('honoPath');

  if (honoPath !== null) {
    url.pathname = honoPath.startsWith('/') ? honoPath : `/${honoPath}`;
    url.searchParams.delete('honoPath');
    request = new Request(url, {
      method: request.method,
      headers: request.headers,
      signal: request.signal,
    });
  }

  return honoHandler(request);
};

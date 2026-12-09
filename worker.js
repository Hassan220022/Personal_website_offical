export default {
  async fetch(request, env) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405 });
    }
    const url = new URL(request.url);
    // Never serve the base64 source files as site assets.
    if (url.pathname.endsWith('.b64')) {
      return new Response('Not found', { status: 404 });
    }
    const response = await env.ASSETS.fetch(request);
    if (response.status !== 404) {
      return response;
    }
    // Fall back to the home page for navigation requests.
    const accept = request.headers.get('accept') || '';
    if (accept.includes('text/html')) {
      const index = await env.ASSETS.fetch(new Request(new URL('/index.html', url), request));
      return new Response(index.body, {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });
    }
    return response;
  },
};

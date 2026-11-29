// Cloudflare Worker: reverse proxy for doodlecube.io
// Strips X-Frame-Options and CSP so the game can be iframed.

const TARGET = 'doodlecube.io';
const TARGET_ORIGIN = `https://${TARGET}`;

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // Build the upstream URL
    const targetUrl = TARGET_ORIGIN + url.pathname + url.search;

    // Build headers to send upstream
    const headers = new Headers(request.headers);
    headers.set('host', TARGET);
    headers.set('origin', TARGET_ORIGIN);
    headers.set('referer', TARGET_ORIGIN + '/');

    // WebSocket upgrade? Pass through directly (CF handles WS natively).
    // X-Frame-Options is irrelevant for WS connections.
    const isWS = request.headers.get('upgrade')?.toLowerCase() === 'websocket';
    if (isWS) {
      return fetch(targetUrl, { method: 'GET', headers });
    }

    // Regular HTTP request
    const init = { method: request.method, headers };
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method)) {
      init.body = request.body;
    }

    const response = await fetch(targetUrl, init);

    // Strip frame-blocking headers
    const newHeaders = new Headers(response.headers);
    newHeaders.delete('x-frame-options');
    newHeaders.delete('content-security-policy');
    newHeaders.delete('content-security-policy-report-only');

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: newHeaders,
    });
  },
};   

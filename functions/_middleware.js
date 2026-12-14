// Cloudflare Pages middleware: one canonical origin.
// www.parkowanielodz.pl and plain http:// are redirected (301) to https://parkowanielodz.pl with the same path and query.
const CANONICAL_HOST = 'parkowanielodz.pl';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const isWww = url.hostname === 'www.' + CANONICAL_HOST;
  const isHttp = url.protocol === 'http:' && url.hostname.endsWith(CANONICAL_HOST);
  if (isWww || isHttp) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}

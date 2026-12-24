// Novus Intelligence WEB (viewer-request). Se publica como novus-web-dev-viewer
// y novus-web-prod-viewer cambiando solo CANONICAL.
// 1) Cualquier host distinto de CANONICAL (www, *.cloudfront.net) -> 301 a
//    https://CANONICAL (conserva ruta y query).
// 2) Rutas sin extensión -> <ruta>/index.html, que el build publica para cada
//    ruta válida de la SPA (vite.config.ts, routeFiles). Si el objeto no existe,
//    S3 responde 403 y CloudFront sirve /404.html con estado 404.
var CANONICAL = 'novusintelligencesolutions.com';
function handler(event) {
  var req = event.request;
  var host = req.headers.host && req.headers.host.value;
  if (host !== CANONICAL) {
    var qs = Object.keys(req.querystring).map(function (k) {
      var q = req.querystring[k];
      return q.multiValue ? q.multiValue.map(function (m) { return k + '=' + m.value; }).join('&') : k + '=' + q.value;
    }).join('&');
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://' + CANONICAL + req.uri + (qs ? '?' + qs : '') } }
    };
  }
  var uri = req.uri || '/';
  if (uri.indexOf('.') === -1) {
    var clean = uri.replace(/\/+$/, '');
    req.uri = clean === '' ? '/index.html' : clean + '/index.html';
  }
  return req;
}

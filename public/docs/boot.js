// Pre-hydration UI boot script: restores sidebar explorer state, width,
// active API section, and theme preference before first paint.
try {
  var r = document.documentElement;
  r.dataset.docsExplorer = localStorage.getItem('leyline.docs.explorer') === 'closed' ? 'closed' : 'open';
  var w = Number(localStorage.getItem('leyline.docs.explorer.width'));
  if (Number.isFinite(w) && w >= 240 && w <= 480) {
    r.style.setProperty('--docs-sidebar-width', w + 'px');
  }
  r.dataset.docsSection =
    ['request', 'response', 'errors', 'examples', 'code'].find(function (s) {
      return location.hash === '#' + s || location.hash.startsWith('#' + s + '-');
    }) || 'request';
  var t = localStorage.getItem('theme');
  if (!t) {
    var lt = localStorage.getItem('leyline-theme');
    if (lt === 'light' || lt === 'dark') localStorage.setItem('theme', lt);
  }
} catch {}

// Keep old bookmarks working without showing HTML filenames in the address bar.
(function () {
  const url = new URL(window.location.href);
  if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'index.html'.length);
    window.location.replace(url.href);
  } else if (url.pathname === '/vacancies/job.html') {
    url.pathname = '/vacancies/role/';
    window.location.replace(url.href);
  }
})();

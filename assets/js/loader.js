(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
  let loader;
  let logoTemplate;
  let generation = 0;
  let watchdog;
  let exitTimer;
  let transitionHandler;
  const lockedElements = [];

  const clearLoader = () => {
    // Invalidate promises belonging to a previous visit or interrupted animation.
    generation += 1;
    clearTimeout(watchdog);
    clearTimeout(exitTimer);
    root.classList.remove('loader-active', 'loader-revealing');
    lockedElements.splice(0).forEach(element => { element.inert = false; });
    document.body?.removeAttribute('aria-busy');
    if (loader) {
      loader.hidden = true;
      loader.classList.remove('is-leaving');
      loader.removeEventListener('transitionend', transitionHandler);
    }
  };

  const playLoader = () => {
    clearLoader();
    if (!loader || !logoTemplate) return;
    const currentGeneration = generation;

    loader.hidden = false;
    root.classList.add('loader-active');
    document.body.setAttribute('aria-busy', 'true');

    // A fresh inline SVG restarts its CSS timeline even with a warm browser cache.
    loader.querySelector('.site-loader-logo').replaceWith(logoTemplate.cloneNode(true));

    [...document.body.children].forEach(element => {
      if (element !== loader && element.tagName !== 'SCRIPT' && !element.inert) {
        element.inert = true;
        lockedElements.push(element);
      }
    });

    const finish = () => {
      if (currentGeneration === generation) clearLoader();
    };
    watchdog = setTimeout(finish, 6500);

    const pageLoaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise(resolve => window.addEventListener('load', resolve, { once: true }));

    Promise.all([
      delay(reducedMotion ? 120 : 2600),
      Promise.race([pageLoaded, delay(reducedMotion ? 800 : 4200)])
    ]).then(() => {
      if (currentGeneration !== generation) return;
      root.classList.add('loader-revealing');
      loader.classList.add('is-leaving');
      transitionHandler = event => {
        if (event.target === loader && event.propertyName === 'opacity') finish();
      };
      loader.addEventListener('transitionend', transitionHandler);
      exitTimer = setTimeout(finish, reducedMotion ? 180 : 650);
    });
  };

  // This script is included only on the homepage. Activate before the body paints.
  root.classList.add('loader-active');
  watchdog = setTimeout(clearLoader, 6500);

  document.addEventListener('DOMContentLoaded', () => {
    loader = document.querySelector('.site-loader');
    logoTemplate = loader?.querySelector('.site-loader-logo')?.cloneNode(true);
    playLoader();
  }, { once: true });

  window.addEventListener('pagehide', clearLoader);
  window.addEventListener('pageshow', event => {
    if (event.persisted) playLoader();
  });
})();

(function () {
  window.JobsBoardSource = {
    load: async function () {
      const apiUrl = String((window.JOBS_BOARD_CONFIG || {}).apiUrl || '');
      const url = new URL(apiUrl, window.location.href);
      if (url.protocol !== 'https:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
        throw new Error('Invalid jobs feed URL.');
      }
      const controller = new AbortController();
      const timeout = setTimeout(function () { controller.abort(); }, 15000);
      try {
        const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'omit' });
        if (!response.ok) throw new Error('Jobs feed is unavailable.');
        const data = await response.json();
        if (!data || data.ok !== true || !Array.isArray(data.jobs)) throw new Error('Invalid jobs feed.');
        return data;
      } finally {
        clearTimeout(timeout);
      }
    },
    refreshMs: function () {
      const ms = Number((window.JOBS_BOARD_CONFIG || {}).refreshMs);
      return Number.isFinite(ms) && ms >= 5000 ? ms : 10000;
    }
  };
})();

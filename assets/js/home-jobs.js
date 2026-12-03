(function () {
  const section = document.querySelector('#home-vacancies');
  if (!section || !window.JobsBoardSource) return;
  const list = section.querySelector('.job-list');
  let selected = [];
  let loading = false;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  async function refresh() {
    if (loading || document.hidden) return;
    loading = true;
    try {
      const data = await window.JobsBoardSource.load();
      const jobs = data.jobs.filter(job => job && job.title && job.slug);
      if (jobs.length < 3) {
        section.hidden = true;
        list.replaceChildren();
        selected = [];
        return;
      }
      // Keep the chosen roles stable during refreshes; replace any removed roles.
      const choices = selected.map(slug => jobs.find(job => job.slug === slug)).filter(Boolean);
      const remaining = jobs.filter(job => !choices.some(choice => choice.slug === job.slug));
      while (choices.length < 3) {
        choices.push(remaining.splice(Math.floor(Math.random() * remaining.length), 1)[0]);
      }
      selected = choices.map(job => job.slug);
      const cards = choices.map(job => {
        const card = element('article', 'job-card');
        const content = element('div', '');
        content.append(element('span', 'job-card-sector', job.sector), element('h3', '', job.title));
        const meta = element('div', 'job-meta');
        [job.location, job.employmentType, job.salaryDisplay].filter(Boolean).forEach(value => {
          meta.append(element('span', '', value));
        });
        content.append(meta);
        const link = element('a', 'job-card-link');
        link.href = 'vacancies/job.html?job=' + encodeURIComponent(job.slug);
        link.setAttribute('aria-label', 'View ' + job.title);
        card.append(content, element('span', 'job-card-action', 'View role'), link);
        return card;
      });
      list.replaceChildren(...cards);
      section.hidden = false;
    } catch (error) {
      section.hidden = true;
    } finally {
      loading = false;
    }
  }
  refresh();
  setInterval(refresh, window.JobsBoardSource.refreshMs());
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
})();

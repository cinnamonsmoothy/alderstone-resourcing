(() => {
const header=document.querySelector('header'), menu=document.querySelector('.menu'), links=document.querySelector('.links');
const scroll=()=>header?.classList.toggle('scrolled',window.scrollY>40);scroll();window.addEventListener('scroll',scroll,{passive:true});
menu?.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
links?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){links?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}});
// Reset only after an element leaves the viewport so reveals replay in either direction.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
document.documentElement.classList.add('js');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
entry.target.classList.toggle('is-visible',entry.isIntersecting);
}),{threshold:0});
document.querySelectorAll('.reveal, .cta-copy, .cta-contacts').forEach(el=>{
el.classList.add('reveal');
observer.observe(el);
});
}
const form = document.querySelector('#enquiry-form');
if (form) {
  const cfg = window.ALDERSTONE_CONFIG || {};
  const result = document.querySelector('#form-result');
  const params = new URLSearchParams(location.search);
  for (const name of ['type', 'sector']) {
    const value = params.get(name);
    if (value && [...form[name].options].some(option => option.value === value)) form[name].value = value;
  }
  const job = params.get('job');
  if (job) form.message.value = 'I am interested in applying for: ' + job + '\n\n';
  if (cfg.email) {
    form.querySelector('button').textContent = 'Open email draft';
    document.querySelector('#contact-note').textContent = 'Your email app will open with your enquiry ready to send. Attach your CV there if you are registering for work, then send the draft.';
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = 'Alderstone – ' + data.get('type');
    const body = [
      ['Name', data.get('name')], ['Email', data.get('email')],
      ['Organisation', data.get('organisation')], ['Sector', data.get('sector')],
      ['Message', data.get('message')],
      ['Privacy consent', data.get('consent') === 'agreed' ? 'Agreed to use of my details for this enquiry or work opportunities; Privacy Policy reviewed.' : '']
    ].filter(item => item[1]).map(item => item.join(': ')).join('\n');
    if (cfg.email) {
      location.href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      result.textContent = 'Email draft requested. Attach your CV if applicable and send it from your email app.';
    } else {
      try {
        await navigator.clipboard.writeText(subject + '\n' + body);
        result.textContent = 'Enquiry copied. It has not been sent.';
      } catch {
        result.textContent = subject + '\n' + body + '\n\nCopy this enquiry manually. It has not been sent.';
      }
    }
  });
}
})();

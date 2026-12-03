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
const form=document.querySelector('#enquiry-form');if(form){const cfg=window.ALDERSTONE_CONFIG||{}, result=document.querySelector('#form-result');const type=new URLSearchParams(location.search).get('type');if(type&&[...form.type.options].some(o=>o.value===type))form.type.value=type;const sector=new URLSearchParams(location.search).get('sector');if(sector&&[...form.sector.options].some(o=>o.value===sector))form.sector.value=sector;const job=new URLSearchParams(location.search).get('job');if(job)form.message.value='I am interested in applying for: '+job+'\n\n';const submit=form.querySelector('button');if(cfg.email){submit.textContent='Open email draft';document.querySelector('#contact-note').textContent='Your email app will open with your enquiry ready to send.';}form.addEventListener('submit',async e=>{e.preventDefault();const data=new FormData(form);const subject='Alderstone – '+data.get('type');const body=[['Name',data.get('name')],['Email',data.get('email')],['Organisation',data.get('organisation')],['Sector',data.get('sector')],['Message',data.get('message')]].filter(x=>x[1]).map(x=>x.join(': ')).join('\n');if(cfg.email){location.href='mailto:'+cfg.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);result.textContent='Email draft requested. Please send it from your email app.';}else{try{await navigator.clipboard.writeText(subject+'\n'+body);result.textContent='Enquiry copied. It has not been sent.';}catch{result.textContent=subject+'\n'+body+'\n\nCopy this enquiry manually. It has not been sent.';}}});}
})();

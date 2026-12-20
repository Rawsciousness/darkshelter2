/* DARKSHELTER new design (test). Plain script, no libraries. */
{
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Safelight mode (dark) */
let saved=null;try{saved=localStorage.getItem('ds-new-theme')}catch(e){}
if(saved)root.dataset.theme=saved;else if(matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';
document.querySelectorAll('[data-theme-btn]').forEach(b=>b.addEventListener('click',()=>{
  const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('ds-new-theme',t)}catch(e){}
}));

/* Menu (phone and tablet) */
const nav=document.querySelector('nav.main'),mb=document.querySelector('.menu-btn');
if(nav&&mb)mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');root.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu';});

/* Prints develop once when seen */
const devs=document.querySelectorAll('.develop');
if(reduce)devs.forEach(d=>d.classList.add('on'));
else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.35});devs.forEach(d=>io.observe(d));}

/* Choose your day: contact sheet */
const pin=document.querySelector('.pin');
if(pin){
  const frames=[...pin.querySelectorAll('.fr')],days=[...document.querySelectorAll('.day')],track=pin.querySelector('.track');
  const phone=matchMedia('(max-width:760px)');
  const develop=f=>{if(f.classList.contains('dev'))return;f.classList.add('dev');setTimeout(()=>f.classList.add('done'),reduce?0:2900);};
  const light=i=>{frames.forEach((f,k)=>f.classList.toggle('lit',k===i));days.forEach((d,k)=>d.classList.toggle('lit',k===i));if(i>=0)develop(frames[i]);};
  /* laptop: develop one after another when the sheet comes into view; point to light */
  const seen=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!phone.matches){frames.forEach((f,k)=>setTimeout(()=>develop(f),reduce?0:k*450));seen.disconnect();}},{threshold:.3});
  seen.observe(pin);
  [...frames,...days].forEach(el=>{
    el.addEventListener('mouseenter',()=>{if(!phone.matches)light(+el.dataset.i)});
    el.addEventListener('mouseleave',()=>{if(!phone.matches)light(-1)});
  });
  /* phone: scrolling down advances the film sideways */
  if(reduce)pin.classList.add('static');
  let cur=-1;
  const onScroll=()=>{
    if(!phone.matches||reduce){track.style.transform='';return;}
    const r=pin.getBoundingClientRect(),span=pin.offsetHeight-innerHeight*.9;
    const p=Math.min(1,Math.max(0,-r.top/Math.max(1,span)));
    const max=track.scrollWidth-track.parentElement.clientWidth;
    track.style.transform=`translateX(${-p*max}px)`;
    const i=Math.min(frames.length-1,Math.round(p*(frames.length-1)));
    if(r.top<innerHeight*.6&&i!==cur){cur=i;light(i);}
  };
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
  /* phone: tapping a name winds the film to that frame (second tap opens the page) */
  days.forEach(d=>d.addEventListener('click',e=>{
    if(!phone.matches||reduce)return;
    const i=+d.dataset.i;if(i===cur)return;e.preventDefault();
    const span=pin.offsetHeight-innerHeight*.9;
    scrollTo({top:pin.getBoundingClientRect().top+scrollY+span*(i/(frames.length-1))+2,behavior:'smooth'});
  }));
}
}

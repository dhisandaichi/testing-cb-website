/* Animasi bersama: preloader, nav, hero, angka, mitra, galeri */
(()=>{let ran=false;const run=()=>{if(ran)return;ran=true;
const $=id=>document.getElementById(id),D=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* preloader */
let fin=false;const L=$('loader');
const done=()=>{if(fin)return;fin=true;D.classList.add('ready');setTimeout(()=>dispatchEvent(new Event('cb:ready')),L?450:0);if(L){L.classList.add('hide');setTimeout(()=>L.remove(),600)}};
if(RM||document.readyState==='complete')setTimeout(done,RM?0:250);else{addEventListener('load',()=>setTimeout(done,250));setTimeout(done,2500)}
/* nav: bayangan saat gulir, tautan aktif, tombol ke atas */
const nav=$('nav'),top=$('toTop');
const links=[...document.querySelectorAll('#links a[href^="#"]')];
const secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const onScroll=()=>{const y=scrollY;nav.classList.toggle('scrolled',y>20);if(top)top.classList.toggle('show',y>600);
  let cur=null;for(const s of secs){if(s.getBoundingClientRect().top<=140)cur=s}
  links.forEach(a=>a.classList.toggle('active',!!cur&&a.getAttribute('href')==='#'+cur.id))};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(top)top.onclick=()=>scrollTo({top:0,behavior:RM?'auto':'smooth'});
/* hero: latar berganti otomatis */
const hero=document.querySelector('.hero[data-slide]'),first=hero&&hero.querySelector(':scope>img');
if(first&&!RM){first.classList.add('hero-bg','on');
  const imgs=[first];let at=first;
  (hero.dataset.slide||'gedung-wide,smart-classroom,lab-komputer,perpustakaan').split(',').forEach(f=>{const i=new Image();i.src='assets/'+f+'.jpg';i.alt='';i.decoding='async';i.className='hero-bg';at.after(i);at=i;imgs.push(i)});
  let k=0;setInterval(()=>{if(document.hidden)return;const n=(k+1)%imgs.length;if(!imgs[n].complete)return;const o=imgs[k];k=n;
    o.classList.remove('on');o.classList.add('prev');imgs[k].classList.add('on');setTimeout(()=>o.classList.remove('prev'),1300)},5000)}
/* muncul bergiliran */
document.querySelectorAll('.reveal').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('reveal'));
  el.style.setProperty('--d',(sib.indexOf(el)%4)*90+'ms');el.addEventListener('transitionend',()=>el.style.setProperty('--d','0s'),{once:true})});
/* angka berjalan */
const st=$('stats');
if(st){const n=s=>document.querySelectorAll(s).length;
  const items=[[n('#fac .fac'),'','Fasilitas belajar'],[n('#ek .ek'),'','Ekstrakurikuler'],[n('#mitra img'),'','Mitra sekolah']];
  if($('waves'))items.push([30,'%','Diskon lunas Gelombang 1']);
  st.innerHTML=items.filter(x=>x[0]).map(([v,s,t])=>`<div><b data-n="${v}" data-s="${s}">${RM?v+s:'0'+s}</b><span>${t}</span></div>`).join('');
  if(!RM){const run=b=>{const v=+b.dataset.n,s=b.dataset.s,t0=performance.now();const f=t=>{const p=Math.min((t-t0)/1500,1);b.textContent=Math.round(v*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
    const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run(e.target);ob.unobserve(e.target)}}),{threshold:.5});
    st.querySelectorAll('b').forEach(b=>ob.observe(b))}}
/* mitra berjalan */
const m=$('mitra');
if(m&&!RM&&m.children.length){const h=m.innerHTML;m.innerHTML='<div class="mq"><div class="mq-set">'+h+'</div><div class="mq-set" aria-hidden="true">'+h.replace(/alt="[^"]*"/g,'alt=""').replace(/title="[^"]*"/g,'')+'</div></div>';m.classList.add('marquee')}
/* galeri bergeser otomatis */
const g=$('gal');
if(g&&!RM&&g.firstElementChild){let hold=false,vis=false;
  ['mouseenter','focusin','touchstart','pointerdown'].forEach(e=>g.addEventListener(e,()=>hold=true,{passive:true}));
  ['mouseleave','focusout'].forEach(e=>g.addEventListener(e,()=>hold=false));
  new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(g);
  setInterval(()=>{if(hold||!vis||document.hidden)return;const w=g.firstElementChild.offsetWidth+14;
    if(g.scrollLeft+g.clientWidth>=g.scrollWidth-4)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:w,behavior:'smooth'})},3500)}
};
if(document.readyState==='complete')run();else{addEventListener('DOMContentLoaded',run);addEventListener('load',run)}
})();

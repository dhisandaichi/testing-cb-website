/* Ganti bahasa ID/EN tanpa server: teks halaman diterjemahkan dari kamus (i18n-en.js),
   teks asli disimpan agar bisa kembali ke Bahasa Indonesia. Data isian pengguna tidak diterjemahkan. */
(()=>{
const D=document.documentElement;
const ATTRS=['placeholder','alt','aria-label','title'];
const SKIP='script,style,noscript,pre,textarea,[data-noi18n]';
const norm=s=>s.replace(/\s+/g,' ').trim();
const txt=new Map(),att=new Map();
let lang='id',mo=null;
try{lang=localStorage.getItem('cb-lang')==='en'?'en':'id'}catch(e){}
const tr=s=>{const T=window.CB_EN||{},P=window.CB_EN_P||[];const k=norm(s);if(!k)return null;
  if(Object.prototype.hasOwnProperty.call(T,k))return T[k];
  for(const [re,r] of P){if(re.test(k))return k.replace(re,r)}
  return null};
const doText=n=>{const el=n.parentElement;if(!el||el.closest(SKIP))return;
  const rec=txt.get(n);if(rec&&n.data===rec.t)return;
  const o=n.data,t=tr(o);if(t==null){txt.delete(n);return}
  const out=o.match(/^\s*/)[0]+t+o.match(/\s*$/)[0];if(out===o)return;
  txt.set(n,{o,t:out});n.data=out};
const doAttr=el=>{if(el.closest(SKIP))return;let rec=att.get(el);
  for(const a of ATTRS){const v=el.getAttribute(a);if(v==null)continue;
    if(rec&&rec[a]&&rec[a].t===v)continue;const t=tr(v);if(t==null)continue;
    rec=rec||{};rec[a]={o:v,t};att.set(el,rec);el.setAttribute(a,t)}};
const walk=root=>{if(!root)return;
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  doAttr(root);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
  let n;while(n=w.nextNode()){if(n.nodeType===3)doText(n);else doAttr(n)}};
let tOrig=null;
const apply=()=>{walk(document.body);if(tOrig==null)tOrig=document.title;const t=tr(tOrig);if(t)document.title=t;
  if(!mo){mo=new MutationObserver(ms=>{for(const m of ms){
    if(m.type==='characterData')doText(m.target);
    else if(m.type==='attributes'){if(ATTRS.includes(m.attributeName))doAttr(m.target)}
    else m.addedNodes.forEach(walk)}});}
  mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS})};
const restore=()=>{if(mo)mo.disconnect();
  txt.forEach((r,n)=>{if(n.data===r.t)n.data=r.o});txt.clear();
  att.forEach((r,el)=>{for(const a in r)if(el.getAttribute(a)===r[a].t)el.setAttribute(a,r[a].o)});att.clear();
  if(tOrig!=null)document.title=tOrig};
const btn=()=>{const b=document.getElementById('langBtn');if(!b)return;
  b.textContent=lang==='en'?'ID':'EN';
  b.setAttribute('aria-label',lang==='en'?'Ganti ke Bahasa Indonesia':'Switch to English');b.title=b.getAttribute('aria-label')};
const set=l=>{l=l==='en'?'en':'id';if(l===lang&&D.lang===l)return;lang=l;try{localStorage.setItem('cb-lang',l)}catch(e){}
  D.lang=l;if(l==='en')apply();else restore();btn();dispatchEvent(new CustomEvent('cb:lang',{detail:l}))};
window.CBI18n={get lang(){return lang},set,t:s=>lang==='en'?(tr(s)??s):s};
const init=()=>{const b=document.getElementById('langBtn');if(b){b.setAttribute('data-noi18n','');b.onclick=()=>set(lang==='en'?'id':'en')}
  D.lang=lang;btn();if(lang==='en')apply()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

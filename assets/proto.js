/* Prototipe: data hanya di localStorage browser ini (tanpa database).
   Mode Tamu / Pendaftar / Admin, tema gelap, nav, pop-up, data contoh. */
(()=>{
const D=document.documentElement,$=id=>document.getElementById(id);
const KEY='cb-proto-v1';
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID');

/* gelombang dan biaya: sama dengan brosur SPMB TP 2027/2028 */
const WAVES=[{no:1,n:'Gelombang 1',a:'2026-11-09',b:'2027-04-24',t:'9 Nov 2026 sampai 24 Apr 2027'},{no:2,n:'Gelombang 2',a:'2027-04-26',b:'2027-06-05',t:'26 Apr sampai 5 Jun 2027'},{no:3,n:'Gelombang 3',a:'2027-06-07',b:null,t:'7 Jun 2027 sampai selesai'}];
const at=(d,h)=>new Date(d+'T'+h+'+07:00');
const waveState=w=>{const n=new Date();if(n<at(w.a,'00:00:00'))return 'soon';if(w.b&&n>at(w.b,'23:59:59'))return 'past';return 'open'};
const curWave=()=>WAVES.find(w=>waveState(w)==='open')||null;
const FEE={daftar:100000,sarana:3500000,disc:.3};
const fee=(gel,lunas)=>{const disc=(gel===1&&lunas)?FEE.sarana*FEE.disc:0;return{daftar:FEE.daftar,sarana:FEE.sarana,disc,total:FEE.daftar+FEE.sarana-disc}};
const STATUS={baru:'Menunggu verifikasi',verif:'Berkas terverifikasi',lulus:'Lulus tes',diterima:'Diterima',batal:'Dibatalkan'};
const ORDER=['baru','verif','lulus','diterima'];

/* data contoh (fiktif) */
const S=(no,nama,nisn,jk,asal,ortu,hp,gel,bantuan,status,lunas,tgl)=>({id:'SPMB-27-'+String(no).padStart(4,'0'),nama,nisn,jk,asal,ortu,hp,gel,bantuan,berkas:status==='baru'?[0,1]:[0,1,2,3,4,5],lunas,status,created:tgl,contoh:true});
const SAMPLE=()=>[
S(1,'Aditya Pratama','0098123401','Laki-laki','SMPN 98 Jakarta','Budi Santoso','081200000101',1,['KJP'],'verif',true,'2026-11-10'),
S(2,'Nabila Putri Lestari','0098123402','Perempuan','SMP Kartika Jakarta','Sri Wahyuni','081200000102',1,[],'baru',false,'2026-11-12'),
S(3,'Rizky Ramadhan','0098123403','Laki-laki','SMPN 147 Jakarta','Agus Salim','081200000103',1,['PIP'],'verif',true,'2026-11-15'),
S(4,'Salsabila Azzahra','0098123404','Perempuan','MTsN 32 Jakarta','Rina Marlina','081200000104',1,['KJP','PIP'],'lulus',true,'2026-11-18'),
S(5,'Kevin Wijaya','0098123405','Laki-laki','SMP Strada Jakarta','Hendra Wijaya','081200000105',1,[],'diterima',true,'2026-11-20'),
S(6,'Aulia Rahma','0098123406','Perempuan','SMPN 103 Jakarta','Dedi Kurniawan','081200000106',1,['BPMS'],'baru',false,'2026-11-25'),
S(7,'Fajar Nugroho','0098123407','Laki-laki','SMPN 257 Jakarta','Joko Susilo','081200000107',1,['PPDB Bersama'],'verif',false,'2026-12-01'),
S(8,'Citra Maharani','0098123408','Perempuan','SMP Bina Taruna','Yuliana','081200000108',1,[],'baru',false,'2026-12-03'),
S(9,'Daffa Alfarizi','0098123409','Laki-laki','SMPN 98 Jakarta','Irwan Hakim','081200000109',1,['KJP'],'verif',true,'2026-12-06'),
S(10,'Maria Angelina','0098123410','Perempuan','SMP Kartika Jakarta','Yohanes Sitorus','081200000110',1,[],'batal',false,'2026-12-08')];
const ST=(id,jabatan,grup)=>({id,jabatan,grup});
const PEOPLE={
kepsek:[ST('kepsek','Kepala Sekolah')],
manajemen:[ST('m1','Wakil Kepala Sekolah Bidang Kurikulum'),ST('m2','Wakil Kepala Sekolah Bidang Kesiswaan'),ST('m3','Wakil Kepala Sekolah Bidang Sarana Prasarana'),ST('m4','Wakil Kepala Sekolah Bidang Humas'),ST('m5','Kepala Tata Usaha'),ST('m6','Bendahara Sekolah')],
guru:[ST('g1','Guru Matematika','mipa'),ST('g2','Guru Fisika','mipa'),ST('g3','Guru Kimia','mipa'),ST('g4','Guru Biologi','mipa'),ST('g5','Guru Bahasa Indonesia','bahasa'),ST('g6','Guru Bahasa Inggris','bahasa'),ST('g7','Guru Bahasa Jepang','bahasa'),ST('g8','Guru Sejarah','ips'),ST('g9','Guru Geografi','ips'),ST('g10','Guru Ekonomi','ips'),ST('g11','Guru Sosiologi','ips'),ST('g12','Guru Pendidikan Agama','karakter'),ST('g13','Guru Pendidikan Pancasila','karakter'),ST('g14','Guru Bimbingan Konseling','karakter'),ST('g15','Guru Informatika (KKA)','tsp'),ST('g16','Guru Seni Budaya','tsp'),ST('g17','Guru PJOK','tsp')],
staf:[ST('s1','Staf Tata Usaha'),ST('s2','Operator Sekolah'),ST('s3','Pustakawan'),ST('s4','Laboran'),ST('s5','Petugas Keamanan'),ST('s6','Petugas Kebersihan')]};
const defName=g=>g==='kepsek'?'Nama Kepala Sekolah, M.Pd.':g==='guru'||g==='manajemen'?'Nama Lengkap, S.Pd.':'Nama Lengkap';

const fresh=()=>({v:1,settings:{spmbOpen:true,popup:true,jamTes:'Diumumkan panitia',ruang:'Diumumkan panitia',seq:10},applicants:SAMPLE(),people:{},me:null});
let store;
const load=()=>{try{store=JSON.parse(ls.get(KEY)||'null')}catch(e){store=null}
  if(!store||!Array.isArray(store.applicants)||!store.settings){store=fresh();save()}
  store.people=store.people||{};return store};
const save=()=>ls.set(KEY,JSON.stringify(store));
load();

/* mode */
const MODES={tamu:'Tamu',pendaftar:'Pendaftar',admin:'Admin'};
const getMode=()=>MODES[ls.get('cb-mode')]?ls.get('cb-mode'):'tamu';
const applySettings=()=>{D.dataset.spmb=store.settings.spmbOpen?'on':'off';
  document.querySelectorAll('[data-home]').forEach(a=>a.href=store.settings.spmbOpen?'index.html':'sekolah.html')};
const me=()=>store.applicants.find(a=>a.id===store.me)||null;
const setMode=(m,quiet)=>{if(!MODES[m])m='tamu';
  if(m==='pendaftar'&&!me()){const a=store.applicants.find(x=>x.status!=='batal')||store.applicants[0];if(a){store.me=a.id;save();if(!quiet)toast('Masuk sebagai pendaftar contoh: '+a.nama)}}
  ls.set('cb-mode',m);D.dataset.mode=m;updSw();dispatchEvent(new CustomEvent('cb:mode',{detail:m}))};

/* tambah pendaftar dari formulir */
const addApplicant=v=>{const ex=store.applicants.find(a=>a.nisn===v.nisn);
  const w=curWave();
  const rec=Object.assign(ex||{id:'SPMB-27-'+String(++store.settings.seq).padStart(4,'0'),status:'baru',created:new Date().toISOString().slice(0,10),contoh:false},
    {nama:v.nama,nisn:v.nisn,jk:v.jk||'',asal:v.asal||'',ortu:v.ortu||'',hp:v.hp||'',gel:v.gel||(w?w.no:3),bantuan:v.bantuan||[],berkas:v.berkas||[],lunas:!!v.lunas,rencana:v.rencana||'',lahir:v.lahir||'',alamat:v.alamat||'',email:v.email||''});
  if(!ex)store.applicants.unshift(rec);
  store.me=rec.id;save();setMode('pendaftar',true);return rec};
const find=q=>{q=String(q||'').trim().toUpperCase().replace(/\s+/g,'');if(!q)return null;
  return store.applicants.find(a=>a.id.toUpperCase()===q||a.id.replace(/-/g,'').toUpperCase()===q.replace(/-/g,'')||a.nisn===q)||null};

/* toast */
let tt;const toast=msg=>{let t=$('cbToast');if(!t){t=document.createElement('div');t.id='cbToast';t.className='toast';t.setAttribute('role','status');document.body.append(t)}
  t.textContent=msg;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600)};

/* pengganti mode (pojok kiri bawah) */
let sw;
const updSw=()=>{if(!sw)return;const m=D.dataset.mode;sw.querySelector('.cur').textContent=MODES[m];
  sw.querySelectorAll('.pane button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m))};
const buildSw=()=>{sw=document.createElement('div');sw.id='modeSw';
  sw.innerHTML=`<button type="button" aria-expanded="false" aria-controls="modePane"><i></i><span>Mode:</span> <span class="cur"></span> ▾</button>
  <div class="pane" id="modePane" role="group" aria-label="Pilih mode tampilan">
  <b>Lihat website sebagai</b>
  <button type="button" data-m="tamu"><span>👀</span><strong>Tamu</strong><small>Pengunjung umum dan calon orang tua</small></button>
  <button type="button" data-m="pendaftar"><span>📝</span><strong>Pendaftar</strong><small>Calon murid yang sudah mengisi formulir</small></button>
  <button type="button" data-m="admin"><span>🛠️</span><strong>Admin</strong><small>Panitia SPMB: dashboard dan pengaturan</small></button>
  <p>Prototipe: semua data hanya tersimpan di browser ini, tidak dikirim ke server.</p></div>`;
  document.body.append(sw);
  const tg=sw.firstElementChild;
  tg.onclick=()=>{const o=sw.classList.toggle('open');tg.setAttribute('aria-expanded',o)};
  sw.querySelectorAll('.pane button').forEach(b=>b.onclick=()=>{setMode(b.dataset.m);sw.classList.remove('open');tg.setAttribute('aria-expanded','false');
    toast('Mode '+MODES[b.dataset.m]+' aktif')});
  document.addEventListener('click',e=>{if(!sw.contains(e.target)){sw.classList.remove('open');tg.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sw.classList.contains('open')){sw.classList.remove('open');tg.setAttribute('aria-expanded','false');tg.focus()}});
  updSw()};

/* tema gelap */
const isDark=()=>D.dataset.theme?D.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const SUN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const updTheme=()=>{const b=$('themeBtn');if(!b)return;const d=isDark();b.innerHTML=d?SUN:MOON;b.setAttribute('aria-label',d?'Ganti ke mode terang':'Ganti ke mode gelap');b.title=b.getAttribute('aria-label');
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=d?'#0b1a10':'#1c6b27'};

/* pop-up poster di beranda */
const popup=()=>{if(!document.body.hasAttribute('data-popup')||!store.settings.spmbOpen||store.settings.popup===false)return;
  if(new URLSearchParams(location.search).has('nopopup'))return;
  const p=document.createElement('div');p.id='promo';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','Info SPMB 2027/2028');
  p.innerHTML=`<div class="card"><button class="x" type="button" aria-label="Tutup">×</button>
  <img src="assets/popup-spmb.webp" alt="Poster SPMB TP 2027/2028 SMAS Chartar Buana: Ayo sekolah di Chaba, jadwal gelombang pendaftaran, persyaratan, fasilitas, dan kontak." width="1000" height="1333">
  <div class="acts"><a class="btn btn-o" href="portal.html">Daftar sekarang</a><a class="btn btn-ghost" href="assets/brosur-spmb-2027.pdf" download>Unduh brosur</a></div></div>`;
  let last=document.activeElement;
  const close=()=>{p.classList.remove('show');setTimeout(()=>p.remove(),200);removeEventListener('keydown',key);if(last&&last.focus)last.focus()};
  const key=e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...p.querySelectorAll('a,button')];const i=f.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}};
  p.addEventListener('click',e=>{if(e.target===p||e.target.closest('.x'))close()});
  document.body.append(p);addEventListener('keydown',key);
  requestAnimationFrame(()=>{p.classList.add('show');p.querySelector('.x').focus()})};

/* muncul saat digulir */
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12}):null;
const reveal=(root=document)=>root.querySelectorAll('.reveal:not(.in)').forEach(el=>io?io.observe(el):el.classList.add('in'));

/* foto staf: kecilkan lalu simpan sebagai data URL */
const shrink=(file,max=360)=>new Promise((ok,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>{const im=new Image();im.onerror=no;im.onload=()=>{
  const s=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(file)});
const person=id=>store.people[id]||(store.people[id]={});

const tgl=iso=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||'');return m?(+m[3])+' '+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][+m[2]-1]+' '+m[1]:(iso||'')};
window.CB={get store(){return store},tgl,save,load,reset(){store=fresh();save();applySettings()},esc,rp,WAVES,waveState,curWave,fee,STATUS,ORDER,PEOPLE,defName,
  me,find,addApplicant,setMode,getMode:()=>D.dataset.mode,toast,reveal,shrink,person,applySettings};

const init=()=>{
  D.dataset.mode=getMode();applySettings();
  /* nav */
  const nav=$('nav'),mb=$('menuBtn');
  if(nav&&mb){mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
    $('links').addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}})}
  const page=(location.pathname.split('/').pop()||'index.html');
  document.querySelectorAll('#links a[href]').forEach(a=>{const h=a.getAttribute('href');
    if(h===page||(a.hasAttribute('data-home')&&(page==='index.html'||page==='sekolah.html')))a.setAttribute('aria-current','page')});
  const yr=$('yr');if(yr)yr.textContent=new Date().getFullYear();
  /* tema */
  const tb=$('themeBtn');if(tb){updTheme();tb.onclick=()=>{D.dataset.theme=isDark()?'light':'dark';ls.set('cb-theme',D.dataset.theme);updTheme()}}
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',updTheme);
  /* pendaftar: tampilkan nama sendiri */
  const fill=()=>{const m=me();document.querySelectorAll('[data-me-name]').forEach(e=>e.textContent=m?m.nama.split(' ')[0]:'');
    document.querySelectorAll('a[data-me-link]').forEach(a=>a.href='status.html'+(m?'?q='+encodeURIComponent(m.id):''))};
  fill();addEventListener('cb:mode',fill);
  buildSw();reveal();
  /* pop-up setelah layar pembuka hilang */
  let shown=false;const go=()=>{if(shown)return;shown=true;setTimeout(popup,350)};
  if(D.classList.contains('ready')&&!$('loader'))go();else{addEventListener('cb:ready',go);setTimeout(go,3600)}
  /* sinkron antar tab */
  addEventListener('storage',e=>{if(e.key===KEY){load();applySettings();dispatchEvent(new Event('cb:data'))}if(e.key==='cb-mode'){D.dataset.mode=getMode();updSw();dispatchEvent(new CustomEvent('cb:mode',{detail:D.dataset.mode}))}});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

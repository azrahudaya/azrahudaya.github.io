// Gambar alat dan ornamen, sama dengan pdf/index.html. Alamat gambar diarahkan ke folder pdf.
for(const a of Object.values(ASET)){if(a.layar)a.layar[0]='pdf/'+a.layar[0];a.hp.forEach(h=>h[0]='pdf/'+h[0]);a.panel.forEach(h=>h[0]='pdf/'+h[0])}
// Proyek yang tampil besar memakai berkas asli: layar dari layar, panel dari aset/ (dibuat bahan/gulir.py).
for(const k of SUSUNAN.kategori.flatMap(c=>c.lain))if(ASET[k].layar&&k!=='ideal')ASET[k].layar[0]=`layar/${k}.webp`;
for(const k of ['cerdikdm','nifas','laktasi','harmoni','rocket','tanamtani','upstairsbrand','poster','akasia','ydlight','almuntadhor','unityanime','kindra'])ASET[k].panel[0][0]=`aset/${k}.webp`;
// Naikkan V saat isi gambar berganti tapi namanya tetap, supaya browser tidak memakai simpanan lama.
const V='?v=12';for(const a of Object.values(ASET))[a.layar,...a.hp,...a.panel].forEach(g=>{if(g)g[0]+=V});
const Q=Object.fromEntries(P.map(p=>[p.k,p])),el=(t,c,p,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;p&&p.append(e);return e};
const img=(p,s,a='')=>{const e=el('img','',p);e.loading='lazy';e.decoding='async';e.src=s;e.alt=a;return e},akhir=p=>+p.tahun.slice(-4);
const lum=h=>[1,3,5].map(i=>{const c=parseInt(h.substr(i,2),16)/255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4}).reduce((t,c,i)=>t+c*[.2126,.7152,.0722][i],0),tinta=h=>1.05/(lum(h)+.05)>=4.5?'#fff':'#111318';
// Versi mendatar. SDIT Raflesia hanya punya lambang bulat, jadi namanya ditulis di sampingnya.
const MENDATAR={'pupr.webp':'pupr-h.webp','superkey.webp':'superkey-h.webp'};
const satuLogo=(par,f,a)=>{const l=f==='raflesia.webp'?el('span','lr',par):par;img(l,'logo/'+(MENDATAR[f]||f),l===par?a:'').loading='eager';if(l!==par)el('b','',l,a)};
const logo=(par,p,m=9)=>p.logo.slice(0,m).forEach(([f,a])=>satuLogo(par,f,a));
const warna=(s,p)=>{const [a,b,c]=WARNA[p.k];s.style.setProperty('--w1',a);s.style.setProperty('--w2',b);s.style.setProperty('--s',`color-mix(in srgb,${c} 62%,#000)`);s.style.setProperty('--tn',tinta(b))};
const letak=(e,o)=>{for(const k in o)k==='w'?e.style.setProperty('--w',o[k]+'px'):e.style[k]=typeof o[k]==='number'?o[k]+'px':o[k];return e};
const bayang=(par,x,y,w,h,r)=>{const e=letak(el('div','by',par),{left:x,top:y,width:w,height:h});e.style.setProperty('--r',r+'px');e.style.setProperty('--l',Math.max(w,h)+'px')};
function monitor(par,p,j,x,y,w,src){const h=(w*(1-.021))*9/16+w*(j==='c'?.0305:.021);if(j==='c')bayang(par,x-w*.085,y+h,w*1.17,w*.026,w*.02);else if(j==='a')bayang(par,x+w*.345,y+h+w*.07,w*.31,w*.012,4);bayang(par,x,y,w,h,w*.02);
 const m=letak(el('div','mon '+j,par),{left:x,top:y,w});img(m,src||ASET[p.k].layar[0],src?'':p.nama);if(j==='c')el('i','bd',m);if(j==='a'){el('i','lh',m);el('i','kk',m)}return h}
const IKON='<svg viewBox="0 0 78 24"><rect y="15" width="4.500" height="8" rx="1.300"/><rect x="6.500" y="11" width="4.500" height="12" rx="1.300"/><rect x="13" y="6" width="4.500" height="17" rx="1.300"/><rect x="19.500" y="1" width="4.500" height="22" rx="1.300"/><path d="M41 4c4 0 7.600 1.500 10.300 4.100l-2.400 2.600a11.500 11.500 0 0 0-15.800 0l-2.400-2.600A14.900 14.900 0 0 1 41 4zm0 7c2.200 0 4.200.8 5.700 2.200l-2.500 2.600a4.700 4.700 0 0 0-6.400 0l-2.500-2.600A8.300 8.300 0 0 1 41 11zm0 7 2.200 1.900L41 22.300l-2.200-2.400z"/><path fill-rule="evenodd" d="M61.500 2h10A4.500 4.500 0 0 1 76 6.500v11a4.500 4.500 0 0 1-4.500 4.500h-10a4.500 4.500 0 0 1-4.500-4.500v-11A4.500 4.500 0 0 1 61.500 2z"/></svg>';
const TINGGI_HP=w=>w*.94/.46+w*.06;
function hp(par,[s,atas,bawah],x,y,w){const h=TINGGI_HP(w);bayang(par,x,y,w,h,w*.17);const e=letak(el('div','hp',par),{left:x,top:y,w});img(e,s);if(atas){e.style.setProperty('--i',atas);const b=el('div','st',e);el('span','',b,'9:41');b.insertAdjacentHTML('beforeend',IKON)}el('i','di',e);if(bawah){e.style.setProperty('--b',bawah);el('i','hm',e)}return h}
function panel(par,s,x,y,w,h,op){bayang(par,x,y,w,h,10);const e=letak(el('div','pn',par),{left:x,top:y,width:w,height:h});if(op)e.style.setProperty('--op',op);img(e,s)}
function susun(g,p,W,H){const a=ASET[p.k],s=W/960;
 if(a.hp.length){const w=790*s,h=w*.5717,u=212*s,t=TINGGI_HP(u),b=228*s,y=(H-h-b)/2;monitor(g,p,'b',56*s,y,w);hp(g,a.hp[0],W-56*s-u,y+h+b-t,u)}
 else if(a.panel.length){const w=690*s,h=w*.5717,b=330*s,y=(H-h-b)/2;monitor(g,p,'b',W-56*s-w,y,w,a.panel[0][0]);monitor(g,p,'b',56*s,y+b,w)}
 else{const w=832*s;monitor(g,p,'b',64*s,(H-w*.5717)/2,w)}}
// Halaman proyek utama: layar miring yang menembus tepi di atas ubin dari elemen.js. Layar: [x, y, lebar, putaran].
const TATA={
 a:{m:[96,120,930,-8],h:[628,366,262,8]},
 b:{m:[84,318,930,7],h:[640,58,250,-7]},
 d:{k:[318,20,760,-9],m:[52,366,800,-9]},
 t:{m:[90,190,980,-8]},
 g:{m:[90,60,930,-6]}};
// Latar kuning memakai turunan jingga dan aksen putih, karena campuran hitam membuatnya kecokelatan.
const hangat=h=>{const [a,b,c]=[1,3,5].map(i=>parseInt(h.substr(i,2),16));return a>190&&b>140&&c<90};
function hias(g,p){const a=ASET[p.k],n=!a.layar?'g':a.hp.length?(p.balik?'b':'a'):a.panel.length?'d':'t',t=TATA[n];
 const mr=([x,y,w,d],h,f)=>{const e=el('div','mr',g);e.style.transformOrigin=`${x+w/2}px ${y+h/2}px`;e.style.transform=`rotate(${d}deg)`;f(e,x,y,w)};
 ubin(g,n,960,900,p.urut,hangat(WARNA[p.k][1]));
 if(!a.layar){const [f,r]=a.panel[0],w=t.m[2];mr(t.m,w/r,(e,x,y)=>panel(e,f,x,y,w,w/r))}
 else{if(t.k)mr(t.k,t.k[2]*.57,(e,x,y,w)=>monitor(e,p,'b',x,y,w,a.panel[0][0]));mr(t.m,t.m[2]*.57,(e,x,y,w)=>monitor(e,p,'b',x,y,w));if(t.h&&a.hp.length)mr(t.h,t.h[2]*2,(e,x,y,w)=>hp(e,a.hp[0],x,y,w))}}
// Foto suasana mengisi petak penuh. Yang lain memakai alat, tiga ponsel, atau lembaran.
const PENUH=['akasia','ydlight','laktasi','harmoni','upstairsbrand','poster','kindra'],UTUH=['logo','tvcguru','asivideo','binari','voicenote'];let giliran=0;
function petak(par,p,W,H){const a=ASET[p.k],s=el('div','seni',par),lebar=W/H>2.1;warna(s,p);s.style.height=H+'px';
 if(PENUH.includes(p.k)){const m=img(s,a.panel[0][0],p.nama);m.style.cssText='display:block;width:100%;height:100%;object-fit:cover;object-position:50% '+(p.k==='upstairsbrand'?'14%':'50%')}
 else if(a.layar&&W/H<1.2)susun(s,p,W,H);
 else if(a.layar&&lebar&&UTUH.includes(p.k)){const w=H*.82/.571;monitor(s,p,'b',(W-w)/2,H*.09,w)}
 else if(a.layar){
  // Petak lebar: monitor dibesarkan dan bagian bawahnya masuk ke tepi petak, supaya isinya terbaca.
  if(lebar){const w=W*(a.hp.length?.68:.74),x=a.hp.length?W*.08:(W-w)/2;monitor(s,p,'b',x,H*.12,w);if(a.hp.length)hp(s,a.hp[0],x+w-W*.02,H*.24,W*.18)}
  else{const j=a.hp.length?'cb'[giliran++%2]:'ab'[giliran++%2],r=.571+{a:.082,b:0,c:.026}[j],w=Math.min(W*(j==='c'?.72:.8),H*.82/r),h=w*r,ada=a.hp.length;monitor(s,p,j,(W-w)/2-(ada?W*.035:0),(H-h)/2,w);if(ada){const u=w*.2;hp(s,a.hp[0],(W+w)/2-u*.72,(H+h)/2-u*1.86,u)}}}
 else if(a.hp.length>1){const u=lebar?W*.205:H*.4,q=a.hp.slice(0,3);[0,2,1].forEach(i=>q[i]&&hp(s,q[i],W/2-u/2+(i-1)*u*1.18,H*(lebar?(i===1?.1:.22):(i===1?.08:.19)),u))}
 else if(a.panel.length>2){const u=W*.255;a.panel.forEach(([f],i)=>panel(s,f,W/2-u/2+(i-1)*(u+W*.03),H*.12,u,H*.76))}
 else{const [f,r]=a.panel[0];if(lebar)panel(s,f,W*.22,H*.12,W*.56,H);else{const h=H*.84,w=h*r;panel(s,f,(W-w)/2,(H-h)/2,w,h)}}
 return s}

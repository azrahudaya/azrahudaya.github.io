// Sistem ornamen. Semua bentuk dibuat dari lingkaran di kotak 200x200 yang sama, menyentuh tepi kotaknya, dan hanya diputar kelipatan 90 derajat.
const BENTUK={
 lingkaran:'<circle cx="100" cy="100" r="100"/>',
 cincin:'<path fill-rule="evenodd" d="M0 100a100 100 0 0 1 200 0 100 100 0 0 1-200 0zm50 0a50 50 0 0 0 100 0 50 50 0 0 0-100 0z"/>',
 setengah:'<path d="M0 200a100 100 0 0 1 200 0z"/><path d="M0 100a100 100 0 0 1 200 0z"/>',
 seperempat:'<path d="M0 200V0a200 200 0 0 1 200 200z"/>',
 daun:'<path d="M0 0h100a100 100 0 0 1 100 100v100H100A100 100 0 0 1 0 100z"/>'
};
// Tekstur: satu warna tipis yang tembus pandang, jadi menyatu dengan gradasi latar, dan tersambung penuh dari tepi ke tepi.
// Aksen: satu bentuk saja per halaman, warna pekat. Nilai warnanya di .ub pada index.html.
const URUT=['seperempat','lingkaran','daun','cincin','setengah'];
// Ukuran kotak, lalu [kolom, baris] bentuk besar (2x2 kotak) dan aksen.
const SUSUN={a:[180,[0,3],[2,4]],b:[180,[0,0],[2,0]],d:[180,[0,0],[4,4]],t:[180,[0,3],[2,0]],g:[180,[0,3],[4,4]],bg:[225,[0,2],[3,3]]};
function ubin(par,nama,W,H,geser,hangat){const isi=[];
 if(nama==='ab')isi.push([280,620,280],[0,760,140],[140,760,140,1]);
 else{const [M,[bx,by],[ax,ay]]=SUSUN[nama];isi.push([bx*M,by*M,2*M]);
  for(let y=0;y*M<H;y++)for(let x=0;x*M<W;x++){if(x>=bx&&x<bx+2&&y>=by&&y<by+2)continue;isi.push([x*M,y*M,M,x===ax&&y===ay])}}
 par.insertAdjacentHTML('afterbegin',`<svg class="ub${hangat?' hangat':''}" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`+isi.map(([x,y,u,aksen],i)=>{const n=x/u+y/u*2;return`<g class="${aksen?'ua':'ut'}" transform="translate(${x} ${y}) scale(${u/200}) rotate(${Math.round(i*3+geser)%4*90} 100 100)">${BENTUK[URUT[Math.round(n+i+geser)%5]]}</g>`}).join('')+'</svg>')}

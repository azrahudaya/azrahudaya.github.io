// Gerak mengikuti posisi gulir: p = seberapa jauh halaman sudah masuk (0-1), q = seberapa jauh halaman berikutnya menutupinya.
// Hanya transform dan opacity yang berubah, dan hanya pada halaman di sekitar layar.
const boleh = matchMedia('(prefers-reduced-motion: no-preference)'), BAR = 56;
const jepit = v => Math.min(1, Math.max(0, v)), halus = v => 1 - (1 - v) ** 3;
let lenis = null, bingkai = 0, vh = 0, atas = [], tinggi = [], kini = -1, masuk = 0;

function skala() {
  document.querySelectorAll('.pg').forEach(g => {
    const { clientWidth: W, clientHeight: H } = g.parentNode, { w, h, cara } = g.dataset, k = cara === 'lebar' ? W / w : Math.max(W / w, H / h);
    g.style.transform = cara === 'lebar' ? `scale(${k})` : `translate(${(W - w * k) / 2}px,${(H - h * k) / 2}px) scale(${k})`;
  });
}
// Besar teks proyek utama menyesuaikan tinggi layar. Kalau tetap tidak muat, halamannya memanjang.
function muat() {
  const lebar = innerWidth > 820;
  document.querySelectorAll('.tx').forEach(x => {
    x.style.fontSize = '';
    if (lebar) for (let u = 20; u >= 14.5; u -= .5) { x.style.fontSize = u + 'px'; if (x.offsetHeight <= vh + 1) break }
  });
}
function ukur() {
  vh = document.documentElement.clientHeight - BAR;
  HAL.forEach(h => h.classList.remove('pin'));
  muat();
  skala();
  let y = 0;
  tinggi = HAL.map(h => h.getBoundingClientRect().height);
  atas = tinggi.map(t => (y += t) - t);
  HAL.forEach((h, i) => h.style.setProperty('--atas', BAR - Math.max(0, tinggi[i] - vh) + 'px'));
  kini = -1;
  if (boleh.matches) gambar(); else diam();
}
function diam() {
  GERAK.forEach(q => q.forEach(([e, f]) => { e.style.transform = f(1, 0) }));
  document.querySelectorAll('.gelap').forEach(e => { e.style.opacity = 0 });
  document.querySelectorAll('.hitung').forEach(e => { e.textContent = e.previousSibling.textContent });
}
function gambar() {
  const y = scrollY;
  let c = 0;
  while (c < HAL.length - 1 && atas[c + 1] <= y + 1) c++;
  if (c !== kini) {
    HAL.forEach((h, i) => h.classList.toggle('pin', Math.abs(i - c) < 2));
    kini = c;
  }
  const maju = i => i >= HAL.length ? 0 : i ? jepit(1 - (atas[i] - y) / vh) : 1;
  for (let i = Math.max(0, c - 1); i <= Math.min(HAL.length - 1, c + 1); i++) {
    const p = i ? halus(maju(i)) : masuk, q = maju(i + 1);
    GERAK.get(HAL[i]).forEach(([e, f]) => { e.style.transform = f(p, q) });
    HAL[i].firstChild.style.transform = q ? `translate3d(0,${-7 * q}%,0)` : '';
    HAL[i].lastChild.style.opacity = q * .4;
    if (i && maju(i) > .8) hitung(HAL[i]);
  }
}
// Angka hasil berjalan sekali saat halamannya sampai.
function hitung(h) {
  if (h.dataset.sudah) return;
  h.dataset.sudah = 1;
  h.querySelectorAll('.hitung').forEach(e => {
    const teks = e.previousSibling.textContent, m = teks.match(/[\d,.]+/), n = +m[0].replace(/,/g, ''), d = (m[0].split('.')[1] || '').length, t0 = performance.now();
    (function maju(t) {
      const k = halus(jepit((t - t0) / 900));
      e.textContent = k < 1 ? teks.replace(m[0], (n * k).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })) : teks;
      if (k < 1) requestAnimationFrame(maju);
    })(t0);
  });
}
function putar(t) {
  lenis.raf(t);
  gambar();
  bingkai = lenis.isScrolling ? requestAnimationFrame(putar) : 0;
}
const bangun = () => { if (lenis && !bingkai) bingkai = requestAnimationFrame(putar) };

function pasang() {
  if (lenis) { lenis.destroy(); lenis = null }
  if (boleh.matches) lenis = new Lenis({ lerp: .12, autoRaf: false });
  ukur();
}
// Ukur lagi tanpa memindahkan pembaca dari halaman yang sedang dilihat.
function ulang() {
  const y = scrollY;
  let i = 0;
  while (i < HAL.length - 1 && atas[i + 1] <= y + 1) i++;
  const sisa = y - atas[i];
  ukur();
  const baru = atas[i] + Math.min(sisa, tinggi[i]);
  if (lenis) lenis.resize();
  if (Math.abs(baru - y) < 1) return;
  if (lenis) lenis.scrollTo(baru, { immediate: true, force: true }); else scrollTo(0, baru);
  if (boleh.matches) gambar();
}
function ke(id) {
  const t = document.getElementById(id), h = t && t.closest('.p');
  if (!h) return false;
  const y = Math.ceil(atas[HAL.indexOf(h)]);
  const jauh = Math.abs(y - scrollY) > vh * 2.5;
  if (lenis && !jauh) { lenis.scrollTo(y); bangun() } else { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); if (boleh.matches) gambar() }
  const j = t.querySelector('h1,h2,h3');
  if (j) { j.tabIndex = -1; j.focus({ preventScroll: true }); j.style.outline = 'none' }
  return true;
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (a && ke(a.hash.slice(1))) { e.preventDefault(); history.pushState(null, '', a.hash) }
});
addEventListener('popstate', () => ke(location.hash.slice(1) || 'cover'));
// Tab bisa berpindah ke halaman yang sedang tertutup, jadi halamannya dibawa ke depan.
document.addEventListener('focusin', e => {
  const h = e.target.closest('.p');
  if (!h || !boleh.matches || !e.target.matches('a:focus-visible')) return;
  const i = HAL.indexOf(h), y = atas[i] + Math.min(Math.max(0, tinggi[i] - vh), Math.max(0, e.target.getBoundingClientRect().top - h.getBoundingClientRect().top - vh / 2));
  if (i !== kini || tinggi[i] > vh + 1) { lenis.scrollTo(y, { immediate: true, force: true }); gambar() }
});
addEventListener('wheel', bangun, { passive: true });
addEventListener('scroll', () => { if (!boleh.matches) return; if (!bingkai) requestAnimationFrame(gambar) }, { passive: true });
let lebarLama = innerWidth, tunda = 0;
addEventListener('resize', () => {
  // Bilah alamat HP mengubah tinggi saja, dan itu tidak perlu menyusun ulang halaman.
  if (innerWidth === lebarLama && innerWidth <= 820) return;
  lebarLama = innerWidth;
  clearTimeout(tunda);
  tunda = setTimeout(ulang, 150);
});
boleh.addEventListener('change', pasang);

document.fonts.ready.then(() => {
  if (!boleh.matches) masuk = 1;
  pasang();
  if (location.hash) ke(location.hash.slice(1));
  // Logo yang selesai dimuat bisa mengubah tinggi halaman.
  let nanti = 0;
  const amati = new ResizeObserver(() => { clearTimeout(nanti); nanti = setTimeout(() => { if (HAL.some((h, i) => Math.abs(h.getBoundingClientRect().height - tinggi[i]) > .5)) ulang() }, 60) });
  HAL.forEach(h => amati.observe(h));
  if (!boleh.matches) return;
  const t0 = performance.now();
  (function buka(t) { masuk = halus(jepit((t - t0) / 1100)); if (kini < 1) gambar(); if (masuk < 1) requestAnimationFrame(buka) })(t0);
});

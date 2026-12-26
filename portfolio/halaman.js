// Menyusun halaman dengan urutan dan isi yang sama seperti PDF. Gerakannya didaftarkan ke GERAK dan dijalankan gerak.js.
const MAIN = document.getElementById('main'), HAL = [], GERAK = new Map(), PDF = 'pdf/Azra-Hudaya-Portfolio.pdf?v=13';
const semua = SUSUNAN.kategori.flatMap(c => [...c.utama, ...c.lain].map(k => Object.assign(Q[k], { c })));
const slug = t => t.toLowerCase().replace(/[^a-z]+/g, '-');

function halaman(kelas, id) {
  const s = el('section', 'p ' + kelas, MAIN), isi = el('div', 'isi', s);
  el('div', 'gelap', s);
  if (id) s.id = id;
  HAL.push(s);
  GERAK.set(s, []);
  return [s, isi, (e, f) => GERAK.get(s).push([e, f])];
}
// Panggung berukuran tetap. Cara 'penuh' menutup wadah, cara 'lebar' mengikuti lebar wadah.
function panggung(par, w, h, cara) {
  const p = el('div', 'pg', par);
  p.style.cssText = `width:${w}px;height:${h}px`;
  Object.assign(p.dataset, { w, h, cara });
  return p;
}
const daftar = (par, q) => { const u = el('ul', '', par); q.forEach(t => el('li', '', u, t)); return u };

// Sampul: dua lajur karya bergerak berlawanan arah.
{
  const [, isi, gerak] = halaman('cv', 'cover'), t = el('div', 'tk', isi);
  el('p', '', t, 'Portfolio 2021-2026');
  el('h1', '', t, 'Azra Hudaya');
  el('p', '', t, `${semua.length} projects in web apps, business systems, design and video`);
  const pg = panggung(el('div', 'wadah', isi), 920, 900, 'penuh');
  [['remindcare', 'sejoli', 'gemahutan', 'bundacare'], ['fundraise', 'icad', 'sonata', 'footnote']].forEach((q, x) => {
    const l = el('div', 'lj', pg);
    l.style.left = x * 476 + 'px';
    q.forEach((k, y) => {
      const w = el('div', 'ks', l);
      w.style.top = (x ? -130 : -20) + y * 312 + 'px';
      petak(w, Q[k], 456, 292);
    });
    gerak(l, (p, q) => `translate3d(0,${x ? -900 * (1 - p) + 110 * q : 900 * (1 - p) - 260 * q}px,0)`);
  });
}

// About
{
  const [, isi] = halaman('ab', 'about'), b = el('div', 'bi', isi);
  ubin(b, 'ab', 560, 900, 1, false);
  el('h2', '', b, 'About');
  ['I study informatics at Universitas Gunadarma and work as a Business System Developer at PT Triyasa Propertindo.', 'I build web apps and internal systems, and I design brands, interfaces and videos.', `This portfolio has ${semua.length} projects from 2021 to 2026, grouped by type of work, newest first.`].forEach(t => el('p', '', b, t));
  const kn = el('div', 'kn', isi), dt = el('div', 'dt', kn);
  Object.entries({
    'Technology': [['Business System Developer', 'PT Triyasa Propertindo, June 2026 - now'], ['Programmer and research assistant', 'Poltekkes Kemenkes Tasikmalaya, September 2024 - January 2026'], ['IT development intern', 'SuperKey Consulting Group, June - October 2024']],
    'Design': [['UX/UI Designer', 'GuruMusik, November 2025 - June 2026'], ['Creative Design Lead', 'GDG On Campus Gunadarma, October 2024 - September 2025'], ['Graphic design mentor', 'GrowthSkill, August 2024 - September 2025']],
    'Education and research': [['Informatics, Universitas Gunadarma', '2023-2027, GPA 3.67'], ['Beasiswa Unggulan scholarship', 'Awardee, 2024'], ['Published in INQUIRY (SAGE)', 'Scopus Q2, 2026'], ['Coding Camp 2026 and Asah 2026', 'DBS Foundation and Dicoding']],
    'Awards': [['2nd place, international BMC', 'UM Purworejo, CNSC and UiTM, 2025'], ['1st place, UI/UX', 'USB Gunadarma, 2024'], ['Best Microsite', 's.id and Aidi Digital, 2024'], ['Top 10, Ericsson Hackathon', 'Ericsson Indonesia, 2024']]
  }).forEach(([j, q]) => {
    const d = el('div', '', dt), u = (el('h3', '', d, j), el('ul', '', d));
    q.forEach(([a, c]) => { const l = el('li', '', u); el('b', '', l, a); el('span', '', l, c) });
  });
  const k = el('div', 'kl', kn);
  [['kemenkes.webp', 'Poltekkes Kemenkes Tasikmalaya'], ['triyasa.webp', 'Triyasa Propertindo'], ['pupr.webp', 'Ministry of Public Works'], ['gurumusik.webp', 'GuruMusik'], ['gdg-h.webp', 'GDG On Campus'], ['superkey.webp', 'SuperKey Consulting Group'], ['mikrotrans.webp', 'Mikrotrans'], ['gunadarma-h.webp', 'Universitas Gunadarma'], ['dicoding.webp', 'Dicoding'], ['dbs.webp', 'DBS Foundation'], ['javas.webp', 'Javas Music School'], ['raflesia.webp', 'SDIT Raflesia']].forEach(([f, a]) => satuLogo(k, f, a));
}

// Daftar menurut tahun, sekaligus navigasi ke tiap proyek. Di HP hanya kategorinya, supaya karya cepat terlihat.
{
  const [, isi] = halaman('tm', 'projects');
  el('h2', '', isi, 'Projects');
  const l = el('div', 'lgd', isi);
  SUSUNAN.kategori.forEach(c => { const a = el('a', '', l); a.href = '#' + slug(c.nama); el('i', 'k', a).style.background = c.warna; a.append(c.nama); el('span', 'jm', a, c.utama.length + c.lain.length) });
  const g = el('div', 'kol', isi);
  [[[2026]], [[2025], [2023, 2022, 2021]], [[2024]]].forEach((grup, i) => {
    const d = el('div', 'y' + i, g);
    grup.forEach(y => {
      el('h3', '', d, y.length > 1 ? '2021-2023' : y[0]);
      const u = el('ul', '', d);
      semua.filter(p => y.includes(akhir(p))).forEach(p => { const a = el('a', '', el('li', '', u)); a.href = '#' + p.k; el('i', 'k', a).style.background = p.c.warna; a.append(p.nama) });
    });
  });
}

// Pembatas kategori: tumpukan kartu menyebar ke tempatnya.
function pembatas(c, i) {
  const [s, isi, gerak] = halaman('bg', slug(c.nama)), q = [...c.utama, ...c.lain], y = q.map(k => Q[k]);
  s.style.cssText = `--c:${c.warna};--tn:${tinta(c.warna)}`;
  ubin(isi, 'bg', 1600, 900, i + 1, hangat(c.warna));
  isi.querySelector('.ub').setAttribute('preserveAspectRatio', 'xMinYMax slice');
  const t = el('div', 'tk', isi), a0 = Math.min(...y.map(p => +p.tahun.slice(0, 4))), a1 = Math.max(...y.map(akhir));
  el('h2', '', t, c.nama);
  el('p', '', t, c.teks);
  const a = el('div', 'an', t);
  el('span', '', a, `${q.length} projects`);
  el('span', '', a, a0 === a1 ? a1 : `${a0}-${a1}`);
  const pg = panggung(el('div', 'wadah', isi), 800, 900, 'penuh');
  [[180, -83, 6], [40, 152, -7], [240, 362, 5], [30, 577, -4]].forEach(([x, y, r], n) => {
    const p = Q[q[n]], k = el('div', 'kr', pg);
    petak(k, p, 640, 392);
    const b = el('b', '', k);
    el('span', '', b, p.nama);
    el('span', '', b, p.tahun);
    gerak(k, (m, k) => { const e = Math.min(1, m * 1.25), z = 1 - e; return `translate3d(${x + (110 - x) * z}px,${y + (620 - y) * z - (n - 1.5) * -60 * k}px,0) rotate(${r * e + (n - 1.5) * 9 * z}deg) scale(.94)` });
  });
}

// Tiga gambar tegak berjajar mengikuti satu garis miring.
function deret(g, p, a) {
  ubin(g, 'g', 960, 900, p.urut, hangat(WARNA[p.k][1]));
  [0, 2, 1].forEach(i => {
    const e = el('div', 'mr', g), w = 290, x = 35 + i * 305, y = 205 - i * 54;
    e.style.transformOrigin = `${x + w / 2}px ${y + 300}px`;
    e.style.transform = 'rotate(-10deg)';
    a.hp.length > 2 ? hp(e, a.hp[i], x, y, w) : panel(e, a.panel[i][0], x, y, w, 500);
  });
}
// Dua proyek dalam satu halaman: dua layar bertumpuk, atau dua foto atas dan bawah.
const GABUNG = { contractreminder: 'monitoring', laktasi: 'harmoni' };
function tumpuk(g, p, r) {
  ubin(g, 'd', 960, 900, p.urut, false);
  [[p, 250, 40, 800], [r, 40, 390, 820]].forEach(([q, x, y, w]) => {
    const e = el('div', 'mr', g);
    e.style.transformOrigin = `${x + w / 2}px ${y + w * .285}px`;
    e.style.transform = 'rotate(-9deg)';
    monitor(e, q, 'b', x, y, w);
  });
}
function namaTautan(u) {
  if (/youtu\.?be/.test(u)) return 'Watch on YouTube';
  if (u.includes('drive.google')) return 'Open on Google Drive';
  if (u.includes('github.io')) return 'Open the e-book';
  const t = u.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return t.length > 60 ? t.split('/')[0] : t;
}

// Satu proyek satu halaman: layar datang dari sisi luar, HP dari bawah, aksen ornamen berputar ke tempatnya.
let nomor = 0;
function proyek(p, i, c, rekan) {
  const kiri = i % 2, t = ISI[p.k] || {}, a = ASET[p.k], [s, isi, gerak] = halaman('fit' + (kiri ? ' kiri' : '') + (rekan ? ' duo' : ISI[p.k] ? '' : ' lain'), p.k);
  warna(s, p);
  p.urut = nomor;
  p.balik = nomor++ % 2;
  const x = el('div', 'tx', isi), pg = panggung(el('div', 'wadah', isi), 960, 900, 'penuh'), g = el('div', 'seni', pg);
  if (rekan && PENUH.includes(p.k)) {
    g.style.background = '#fff';
    [p, rekan].forEach((q, n) => {
      const f = el('div', 'gr belah', g);
      f.style.top = n * 454 + 'px';
      const m = img(f, ASET[q.k].panel[0][0], q.nama);
      m.className = 'foto';
      gerak(m, k => `scale(${1.18 - .18 * k})`);
    });
  } else if (PENUH.includes(p.k)) {
    const f = el('div', 'gr', g);
    img(f, a.panel[0][0], p.nama).className = 'foto';
    if (p.k === 'upstairsbrand') f.firstChild.style.objectPosition = '50% 14%';
    gerak(f, m => `scale(${1.18 - .18 * m})`);
  } else {
    rekan ? tumpuk(g, p, rekan) : a.hp.length > 2 || a.panel.length > 2 ? deret(g, p, a) : hias(g, p);
    const ua = g.querySelector('.ua'), [, ax, ay, k, r] = ua.getAttribute('transform').match(/translate\((\S+) (\S+)\) scale\((\S+)\) rotate\((\S+)/).map(Number);
    const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = 200 * k;
    v.setAttribute('viewBox', '0 0 200 200');
    v.setAttribute('class', 'ax ub' + (g.querySelector('.ub').classList.contains('hangat') ? ' hangat' : ''));
    v.style.cssText = `left:${ax}px;top:${ay}px;width:${u}px;height:${u}px`;
    ua.setAttribute('transform', `rotate(${r} 100 100)`);
    v.append(ua);
    g.querySelector('.ub').after(v);
    gerak(v, m => `rotate(${-180 * (1 - m)}deg)`);
  }
  const arah = kiri ? -1 : 1;
  [...g.querySelectorAll('.mr')].forEach((e, n, q) => {
    const d = +e.style.transform.match(/-?[\d.]+/)[0], akhirnya = n === q.length - 1 && q.length > 1;
    gerak(e, akhirnya
      ? (m, k) => { const z = 1 - Math.max(0, m * 1.35 - .35); return `translate3d(0,${760 * z - 70 * k}px,0) rotate(${d + 16 * arah * z}deg)` }
      : (m, k) => { const z = 1 - m; return `translate3d(${640 * arah * z}px,${120 * z - 25 * k}px,0) rotate(${d - 14 * arah * z}deg)` });
  });
  if (p.logo.length) logo(el('div', 'lg', x), p);
  (rekan ? [p, rekan] : []).forEach(q => {
    const d = el('div', 'pr', x);
    if (q === rekan) d.id = q.k;
    el('h3', '', d, q.nama);
    el('p', 'is', d, q.isi);
    if (ISI[q.k]) daftar(d, ISI[q.k].kerja);
  });
  if (!rekan) { el('h3', '', x, p.nama); el('p', 'is', x, p.isi) }
  const f = el('dl', 'fk', x), fk = (a, b) => { el('dt', '', f, a); el('dd', '', f, b) };
  fk('Year', p.tahun);
  if (t.peran) fk('Role', t.peran);
  if (p.rel) { const m = p.rel.match(/^(For|With) (.+)/); fk(m ? m[1] : 'Context', m ? m[2] : p.rel) }
  if (rekan) return;
  const b = (n, v) => { if (!v || !v.length) return; const z = el('section', '', x); el('h4', '', z, n); Array.isArray(v) ? daftar(z, v) : el('p', '', z, v) };
  if (t.kini) {
    const d = el('div', 'bn', x);
    [['Before', t.sebelum], ['Now', t.kini]].forEach(([n, v]) => { const z = el('section', '', d); el('h4', '', z, n); el('p', '', z, v) });
  } else {
    if (c.nama !== 'Business systems') b('Before', t.sebelum);
    b('Objective', t.tujuan);
  }
  b('What I worked on', t.kerja);
  const w = el('div', 'bw', x), n = ANGKA[p.k];
  if (n) {
    const z = el('section', 'hs', w);
    el('h4', '', z, 'Results in numbers');
    const d = el('div', 'ak n' + n.a.length, z);
    n.a.forEach(([v, k]) => { const e = el('div', '', d), a = el('b', '', e); el('i', 'baca', a, v); const h = el('span', 'hitung', a, v); h.setAttribute('aria-hidden', 'true'); h.style.cssText = 'display:inline;line-height:inherit'; el('span', '', e, k) });
    if (n.c) el('p', '', z, n.c);
  }
  if (p.link) el('a', 'bt', w, namaTautan(p.link)).href = p.link;
}

const urut = (a, b) => akhir(Q[b]) - akhir(Q[a]);
SUSUNAN.kategori.forEach((c, i) => {
  pembatas(c, i);
  // Tahun terbaru dulu. Pada tahun yang sama, proyek utama lebih dulu.
  [...c.utama, ...c.lain].sort(urut).filter(k => !Object.values(GABUNG).includes(k)).forEach((k, n) => proyek(Q[k], n, c, Q[GABUNG[k]]));
});

// Kontak
{
  const [, isi] = halaman('ct', 'contact'), d = el('div', '', isi);
  el('h2', '', d, 'Contact');
  const a = el('a', 'ud', d, 'Download PDF, 24 MB');
  a.href = PDF;
  a.download = 'Azra-Hudaya-Portfolio.pdf';
  const u = el('ul', '', isi);
  KONTAK.forEach(([n, t, l, g]) => { const a = el('a', '', el('li', '', u)); a.href = l; a.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" aria-hidden="true">${g}</svg>`); el('b', '', a, n); el('span', '', a, t) });
}

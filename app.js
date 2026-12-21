'use strict';

/* =====================================================
   Aplikasi Ponselia - servis HP
   Tahap 1-2: Login, Dashboard, Transaksi Servis, Data Customer
   ===================================================== */

const IKON = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 11.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6"/>',
  box: '<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  link: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  collapse: '<path d="M11 17l-5-5 5-5M18 17l-5-5 5-5"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pencil: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  unduh: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  kolom: '<path d="M4 6h9M4 12h6M4 18h9"/><circle cx="17.5" cy="14.5" r="2.5"/><path d="M17.5 10v2M17.5 17v2M13 14.5h2M20 14.5h2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  keluar: '<path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5M15 8l4 4-4 4M19 12H9"/>',
  kiri: '<path d="M15 18l-6-6 6-6"/>'
};
const ikon = (k) => `<svg class="ik" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[k] || ''}</svg>`;

const MENU = [
  { id: 'dashboard',  label: 'Dashboard',  icon: 'grid' },
  { id: 'servis',     label: 'Servis',     icon: 'wrench', sub: [
      { id: 'catat',  label: 'Catat transaksi', href: '#/servis' },
      { id: 'daftar', label: 'Daftar transaksi', href: '#/servis/daftar' },
      { id: 'status', label: 'Status servis',   href: '#/servis/status' },
      { id: 'nota',   label: 'Nota servis',     href: '#/servis/nota' }
  ] },
  { id: 'pembelian',  label: 'Pembelian',  icon: 'cart' },
  { id: 'pengeluaran', label: 'Pengeluaran', icon: 'wallet' },
  { id: 'stok',       label: 'Stok',       icon: 'box', sub: [
      { id: 'daftar',      label: 'Daftar barang',     href: '#/stok' },
      { id: 'riwayat',     label: 'Riwayat stok',      href: '#/stok/riwayat' },
      { id: 'penyesuaian', label: 'Penyesuaian stok',  href: '#/stok/penyesuaian' }
  ] },
  { id: 'customer',   label: 'Customer',   icon: 'users' },
  { id: 'laporan',    label: 'Laporan',    icon: 'chart', sub: [
      { id: 'ringkasan', label: 'Ringkasan laba',  href: '#/laporan' },
      { id: 'servis',    label: 'Servis',          href: '#/laporan/servis' },
      { id: 'kerusakan', label: 'Kerusakan',       href: '#/laporan/kerusakan' },
      { id: 'pembelian', label: 'Pembelian',       href: '#/laporan/pembelian' },
      { id: 'pengeluaran', label: 'Pengeluaran',   href: '#/laporan/pengeluaran' },
      { id: 'stok',      label: 'Nilai stok',      href: '#/laporan/stok' },
      { id: 'teknisi',   label: 'Bagian teknisi',  href: '#/laporan/teknisi' }
  ] },
  { id: 'pengaturan', label: 'Pengaturan', icon: 'gear', sub: [
      { id: 'pembayaran',  label: 'Pembayaran',          href: '#/pengaturan' },
      { id: 'tampilan',    label: 'Tampilan',            href: '#/pengaturan/tampilan' },
      { id: 'persentase',  label: 'Persentase teknisi',  href: '#/pengaturan/persentase' },
      { id: 'kategori',    label: 'Kategori pengeluaran', href: '#/pengaturan/kategori' },
      { id: 'nota',        label: 'Nota',                href: '#/pengaturan/nota' },
      { id: 'impor',       label: 'Impor data',          href: '#/pengaturan/impor' }
  ] }
];

const app = document.getElementById('app');
let db = null;
let user = null;
let content = null;

/* ---------- Helper ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

const tglIndo = (d) => d
  ? new Date(d + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
  : '-';

function hariIni() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

// 0812-3456-789 / +62 812 3456 789 -> 08123456789
function rapikanHp(v) {
  let n = String(v || '').replace(/\D/g, '');
  if (n.startsWith('62')) n = '0' + n.slice(2);
  return n;
}

let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function pesanError(err) {
  if (!err) return 'Terjadi kesalahan.';
  return err.message || String(err);
}


/* ---------- Jenis kerusakan ---------- */
const JENIS_KERUSAKAN = ['LCD', 'Battery', 'Tombol', 'Speaker', 'Charger', 'Software', 'IC', 'Lainnya'];
// Servis lama yang masih berupa teks bebas ditebak dari katanya
const KATA_KERUSAKAN = {
  LCD: /lcd|layar|touchscreen|\bts\b/i,
  Battery: /batt?e?ry|batre|baterai|\bbat\b/i,
  Tombol: /tombol|button|power|volume/i,
  Speaker: /speaker|spiker|buzzer|mic\b|mikrofon/i,
  Charger: /charg|cas\b|casan|konektor|port/i,
  Software: /software|soft\b|bootloop|hang|flash|reset|frp|update/i,
  IC: /\bic\b|mesin|mati total|short/i
};
function jenisKerusakanServis(r) {
  if (Array.isArray(r.jenis_kerusakan) && r.jenis_kerusakan.length) return r.jenis_kerusakan;
  const teks = String(r.kerusakan || '');
  const hasil = Object.keys(KATA_KERUSAKAN).filter((k) => KATA_KERUSAKAN[k].test(teks));
  return hasil.length ? hasil : ['Lainnya'];
}

/* ---------- Helper HP, kelengkapan, kunci layar ---------- */
const namaHp = (r) => [r.merk_hp, r.tipe_hp].filter(Boolean).join(' ');

const POLA_TENGAH = { '1-3': 2, '4-6': 5, '7-9': 8, '1-7': 4, '2-8': 5, '3-9': 6, '1-9': 5, '3-7': 5 };
const titikPola = (n) => ({ x: 50 + ((n - 1) % 3) * 100, y: 50 + Math.floor((n - 1) / 3) * 100 });
const garisPola = (pts, tebal) => pts.length > 1
  ? `<polyline points="${pts.map((p) => p.x + ',' + p.y).join(' ')}" fill="none" stroke="#0f766e" stroke-width="${tebal}" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`
  : '';

// Gambar kecil pola kunci (untuk daftar)
function miniPola(urut, ukuran = 56) {
  const dots = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
    const p = titikPola(n);
    const i = urut.indexOf(n);
    const warna = i === 0 ? '#16a34a' : i > 0 ? '#0f766e' : '#cbd5e1';
    return `<circle cx="${p.x}" cy="${p.y}" r="${i >= 0 ? 20 : 15}" fill="${warna}"/>`;
  }).join('');
  return `<svg class="pola-mini" viewBox="0 0 300 300" width="${ukuran}" height="${ukuran}" aria-label="Pola kunci">${garisPola(urut.map(titikPola), 12)}${dots}</svg>`;
}

function kunciHtml(r) {
  if (!r.password_pola) return '<span class="muted">-</span>';
  if (r.jenis_kunci === 'pola') {
    const urut = String(r.password_pola).split('-').map(Number).filter((n) => n >= 1 && n <= 9);
    return `${miniPola(urut)}<span class="muted">${esc(urut.join('-'))}</span>`;
  }
  return `PIN: <b>${esc(r.password_pola)}</b>`;
}

// Kotak pola kunci 3x3 yang bisa digambar dengan jari atau mouse
function buatPola(wadah, saatBerubah) {
  let urut = [];
  let menggambar = false;
  let ptr = null;
  wadah.innerHTML = '<svg viewBox="0 0 300 300" class="pola-svg" aria-label="Kotak pola kunci"></svg>';
  const svg = wadah.firstElementChild;

  const posisi = (e) => {
    const k = svg.getBoundingClientRect();
    return { x: ((e.clientX - k.left) * 300) / k.width, y: ((e.clientY - k.top) * 300) / k.height };
  };
  const kena = (p) => {
    for (let n = 1; n <= 9; n++) {
      const t = titikPola(n);
      if (Math.hypot(p.x - t.x, p.y - t.y) < 40) return n;
    }
    return null;
  };
  function tambah(n) {
    if (urut.includes(n)) return;
    if (urut.length) {
      const a = urut[urut.length - 1];
      const tengah = POLA_TENGAH[Math.min(a, n) + '-' + Math.max(a, n)];
      if (tengah && !urut.includes(tengah)) urut.push(tengah); // titik di tengah ikut terhubung
    }
    urut.push(n);
  }
  function gambar() {
    const pts = urut.map(titikPola);
    if (menggambar && ptr && pts.length) pts.push(ptr);
    const dots = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
      const t = titikPola(n);
      const aktif = urut.includes(n);
      return (aktif ? `<circle cx="${t.x}" cy="${t.y}" r="30" fill="#0f766e" opacity=".18"/>` : '') +
        `<circle cx="${t.x}" cy="${t.y}" r="${aktif ? 17 : 14}" fill="${aktif ? '#0f766e' : '#6b7cf0'}" stroke="#fff" stroke-width="4"/>`;
    }).join('');
    svg.innerHTML = garisPola(pts, 8) + dots;
  }

  svg.addEventListener('pointerdown', (e) => {
    const p = posisi(e);
    const n = kena(p);
    if (!n) return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    urut = [];
    menggambar = true;
    ptr = p;
    tambah(n);
    gambar();
    saatBerubah(urut.slice());
  });
  svg.addEventListener('pointermove', (e) => {
    if (!menggambar) return;
    ptr = posisi(e);
    const n = kena(ptr);
    if (n && !urut.includes(n)) tambah(n);
    gambar();
    saatBerubah(urut.slice());
  });
  const selesai = () => {
    if (!menggambar) return;
    menggambar = false;
    ptr = null;
    gambar();
    saatBerubah(urut.slice());
  };
  svg.addEventListener('pointerup', selesai);
  svg.addEventListener('pointercancel', selesai);

  gambar();
  return {
    get: () => urut.slice(),
    set: (arr) => { urut = (arr || []).filter((n) => n >= 1 && n <= 9); gambar(); saatBerubah(urut.slice()); },
    reset: () => { urut = []; gambar(); saatBerubah([]); }
  };
}

/* ---------- Mulai ---------- */
function tampilkanGagalMulai(err) {
  const pesan = (err && err.message) ? err.message : String(err);
  app.innerHTML = `<div class="login"><div class="card"><h1>Aplikasi gagal dimulai</h1>
    <p class="muted" style="text-align:left;word-break:break-word">${esc(pesan)}</p>
    <p class="muted" style="text-align:left">Periksa isi <b>config.js</b> dan pastikan semua file sudah terunggah.</p></div></div>`;
}

let gagalLogin = 0, jedaLoginSampai = 0;

async function mulai() {
  if (!CONFIG.SUPABASE_URL || CONFIG.SUPABASE_URL.startsWith('ISI_') ||
      !CONFIG.SUPABASE_ANON_KEY || CONFIG.SUPABASE_ANON_KEY.startsWith('ISI_')) {
    app.innerHTML = `<div class="login"><div class="card"><h1>Belum dikonfigurasi</h1>
      <p class="muted">Buka file <b>config.js</b>, lalu isi SUPABASE_URL dan SUPABASE_ANON_KEY
      sesuai panduan.</p></div></div>`;
    return;
  }
  if (!window.supabase) {
    app.innerHTML = `<div class="login"><div class="card"><h1>Tidak ada koneksi</h1>
      <p class="muted">Library Supabase gagal dimuat. Periksa koneksi internet lalu muat ulang halaman.</p></div></div>`;
    return;
  }
  db = window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);

  const { data } = await db.auth.getSession();
  user = data.session ? data.session.user : null;

  db.auth.onAuthStateChange((_event, session) => {
    const sebelumnya = !!user;
    user = session ? session.user : null;
    if (!!user !== sebelumnya) render();
  });

  window.addEventListener('hashchange', () => { if (user) renderHalaman(); });
  pasangLogoutOtomatis();
  render();
}

/* ---------- Keamanan: keluar otomatis bila lama tidak dipakai ---------- */
let terakhirAktif = Date.now();
function pasangLogoutOtomatis() {
  const batas = (Number(CONFIG.IDLE_MENIT) || 30) * 60 * 1000;
  const catat = () => { terakhirAktif = Date.now(); };
  ['click', 'keydown', 'pointerdown', 'touchstart', 'scroll'].forEach((n) =>
    window.addEventListener(n, catat, { passive: true }));
  const periksa = async () => {
    if (!user || Date.now() - terakhirAktif < batas) return;
    try { sessionStorage.setItem('ponselia_idle', '1'); } catch (e) { /* abaikan */ }
    await db.auth.signOut();
  };
  setInterval(periksa, 30000);
  // Saat tab dibuka kembali setelah lama ditinggal (misal HP dikunci), cek langsung
  document.addEventListener('visibilitychange', () => { if (!document.hidden) periksa(); });
}

async function render() {
  if (!user) return renderLogin();
  await muatPengaturan();
  if (!user) return;
  renderShell();
  renderHalaman();
}

/* ---------- Login ---------- */
function renderLogin() {
  app.innerHTML = `
    <div class="login">
      <div class="card">
        <img class="logo-login" src="logo.png" alt="" width="72" height="72">
        <h1>${esc(CONFIG.NAMA_TOKO)}</h1>
        <p class="muted">Masuk untuk melanjutkan</p>
        <form id="formLogin">
          <label>Username<input name="username" autocomplete="username" autocapitalize="none" required></label>
          <label>Password<input name="password" type="password" autocomplete="current-password" required></label>
          <button class="btn" type="submit">Masuk</button>
          <div class="error" id="loginError" hidden></div>
        </form>
      </div>
    </div>`;

  try {
    if (sessionStorage.getItem('ponselia_idle') === '1') {
      sessionStorage.removeItem('ponselia_idle');
      const e0 = document.getElementById('loginError');
      e0.textContent = 'Anda keluar otomatis karena lama tidak dipakai. Silakan masuk lagi.';
      e0.hidden = false;
    }
  } catch (e) { /* abaikan */ }
  document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const btn = f.querySelector('button');
    const err = document.getElementById('loginError');
    err.hidden = true;
    btn.disabled = true;
    btn.textContent = 'Memproses...';

    if (Date.now() < jedaLoginSampai) {
      err.textContent = 'Terlalu banyak percobaan. Tunggu ' + Math.ceil((jedaLoginSampai - Date.now()) / 1000) + ' detik.';
      err.hidden = false; btn.disabled = false; btn.textContent = 'Masuk';
      return;
    }
    const username = f.username.value.trim().toLowerCase().replace(/\s+/g, '');
    const email = username.includes('@') ? username : `${username}@${CONFIG.EMAIL_DOMAIN}`;
    const { error } = await db.auth.signInWithPassword({ email, password: f.password.value });

    if (error) {
      gagalLogin += 1;
      if (gagalLogin >= 5) { jedaLoginSampai = Date.now() + 60000; gagalLogin = 0; }
      err.textContent = jedaLoginSampai > Date.now()
        ? 'Terlalu banyak percobaan salah. Coba lagi 1 menit lagi.' : 'Username atau password salah.';
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = 'Masuk';
    }
    // Jika berhasil, onAuthStateChange otomatis menampilkan aplikasi
  });
}

/* ---------- Kerangka halaman ---------- */
function renderShell() {
  const nama = (user.email || '').split('@')[0];
  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <span class="brand"><img class="logo-penuh logo-terang" src="logo-lengkap.png" alt="${esc(namaToko())}" height="34"><img class="logo-penuh logo-gelap" src="logo-lengkap-gelap.png" alt="${esc(namaToko())}" height="34"></span>
        <div class="pop-wrap">
          <button class="btn ghost small" id="btnPintas" type="button">${ikon('bolt')}<span>Pintasan</span></button>
          <div class="pop" id="popPintas" hidden>
            <a href="#/servis">+ Servis baru</a>
            <a href="#/pembelian/baru">+ Pembelian baru</a>
            <a href="#/servis/status">Status servis</a>
            <a href="#/stok">Daftar stok</a>
            <a href="#/stok/penyesuaian">Penyesuaian stok</a>
          </div>
        </div>
        <span class="spacer"></span>
        <div class="pop-wrap">
          <button class="btn-ikon lonceng" id="btnNotif" title="Pemberitahuan" aria-label="Pemberitahuan">${ikon('bell')}<span class="lencana" id="jmlNotif" hidden>0</span></button>
          <div class="pop pop-kanan" id="popNotif" hidden><span class="muted" style="padding:8px 12px;display:block">Memuat...</span></div>
        </div>
        <span class="who"><span class="who-teks"><b>${esc(namaToko())}</b><small>${esc(nama)}</small></span> <button class="btn ghost small" id="btnKeluar">Keluar</button></span>
      </header>
      <nav class="nav">
        <div class="gs-brand">
          <img class="gs-logo" src="logo.png" alt="" width="46" height="46">
          <div class="gs-judul"><b>${esc(namaToko())}</b><small>Servis HP</small></div>
          <button class="gs-tgl" id="btnRingkas" type="button" title="Ciutkan menu samping" aria-label="Ciutkan menu samping">${ikon('kiri')}</button>
        </div>
        <div class="gs-nav">
          <label class="gs-cari" title="Cari menu (Ctrl+K)">${ikon('search')}<input id="cariMenu" type="search" placeholder="Cari menu" autocomplete="off" aria-label="Cari menu"><kbd>Ctrl K</kbd></label>
          ${[['UTAMA', ['dashboard', 'servis', 'pembelian', 'pengeluaran']], ['DATA', ['stok', 'customer', 'laporan']], ['SISTEM', ['pengaturan']]].map(([judul, ids]) => `
          <div class="gs-bagian"><div class="gs-label">${judul}</div>${ids.map((id) => MENU.find((x) => x.id === id)).filter(Boolean).map((m) => {
            const lenc = m.id === 'servis' ? '<span class="gs-lenc" id="lencServis" hidden></span>' : m.id === 'stok' ? '<span class="gs-lenc hijau" id="lencStok" hidden></span>' : '';
            const utama = `<a href="#/${m.id}" data-id="${m.id}" title="${esc(m.label)}"><span class="ic">${ikon(m.icon)}</span><span class="lbl">${m.label}</span>${lenc}${m.sub ? '<span class="chev">▾</span>' : ''}</a>`;
            if (!m.sub) return utama;
            return `<div class="grp" data-id="${m.id}">${utama}<div class="subnav">${m.sub.map((x) =>
              `<a href="${x.href}" data-sub="${x.id}">${x.label}</a>`).join('')}</div></div>`;
          }).join('')}</div>`).join('')}
        </div>
        <div class="gs-bawah">
          <button class="gs-mode" id="btnMode" type="button" title="Mode gelap">
            <span class="ic">${ikon('sun')}</span><span class="lbl">Mode gelap</span><span class="gs-saklar"><i></i></span>
          </button>
          <div class="gs-user">
            <span class="gs-av">${esc((nama[0] || 'U').toUpperCase())}</span>
            <div class="gs-nama"><b>${esc(nama)}</b><small>${esc(namaToko())}</small></div>
            <button class="gs-keluar btn-keluar" type="button" title="Keluar" aria-label="Keluar">${ikon('keluar')}</button>
          </div>
        </div>
      </nav>
      <div class="scrim" id="scrim"></div>
      <div class="bar-hp" id="barHp">
        <a href="#/dashboard" data-id="dashboard"><span class="ic">${ikon('grid')}</span><span class="lbl">Dashboard</span></a>
        <a href="#/servis" data-id="servis"><span class="ic">${ikon('wrench')}</span><span class="lbl">Servis</span></a>
        <a href="#/pembelian" data-id="pembelian"><span class="ic">${ikon('cart')}</span><span class="lbl">Pembelian</span></a>
        <a href="#/stok" data-id="stok"><span class="ic">${ikon('box')}</span><span class="lbl">Stok</span></a>
        <button type="button" id="btnMenuHp"><span class="ic">${ikon('menu')}</span><span class="lbl">Menu</span></button>
      </div>
      <main id="content"></main>
      <div class="tip" id="tip" hidden></div>
    </div>`;
  content = document.getElementById('content');
  document.querySelectorAll('#btnKeluar, .btn-keluar').forEach((b) => b.addEventListener('click', async () => {
    await db.auth.signOut();
  }));

  // Saklar mode gelap di menu samping
  const sinkronMode = () => {
    const gelap = document.documentElement.dataset.theme === 'dark';
    document.getElementById('btnMode').classList.toggle('nyala', gelap);
  };
  sinkronMode();
  document.getElementById('btnMode').addEventListener('click', () => {
    terapkanTema(document.documentElement.dataset.theme === 'dark' ? 'terang' : 'gelap', true);
    sinkronMode();
  });

  // Cari menu (Ctrl+K): menyaring menu dan submenu
  const cariMenu = document.getElementById('cariMenu');
  const saringMenu = () => {
    const q = cariMenu.value.trim().toLowerCase();
    document.querySelectorAll('.gs-nav .gs-bagian').forEach((bag) => {
      let adaIsi = false;
      bag.querySelectorAll(':scope > a, :scope > .grp').forEach((el) => {
        const utama = el.matches('a') ? el : el.querySelector(':scope > a');
        const cocokUtama = !q || utama.textContent.toLowerCase().includes(q);
        let subCocok = false;
        el.querySelectorAll('.subnav a').forEach((sa) => {
          const c = !q || cocokUtama || sa.textContent.toLowerCase().includes(q);
          sa.hidden = !c; if (q && c && !cocokUtama) subCocok = true;
        });
        const tampil = cocokUtama || subCocok;
        el.hidden = !tampil; if (tampil) adaIsi = true;
        if (el.classList.contains('grp')) el.classList.toggle('buka-cari', !!q && tampil);
      });
      bag.hidden = !adaIsi;
    });
  };
  cariMenu.addEventListener('input', saringMenu);
  cariMenu.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      // pilih submenu yang cocok dulu, kalau tidak ada pilih menu utama pertama
      const a = document.querySelector('.gs-bagian:not([hidden]) .grp.buka-cari .subnav a:not([hidden])') || document.querySelector('.gs-bagian:not([hidden]) a[data-id]:not([hidden])');
      if (a) { cariMenu.value = ''; saringMenu(); location.hash = a.getAttribute('href'); cariMenu.blur(); }
    }
    if (e.key === 'Escape') { cariMenu.value = ''; saringMenu(); cariMenu.blur(); }
  });
  if (!window.__pintasMenu) {
    window.__pintasMenu = true;
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const c = document.getElementById('cariMenu');
        if (c && c.offsetParent !== null) { e.preventDefault(); document.body.classList.remove('nav-ringkas'); c.focus(); }
      }
    });
  }

  // Menu samping bisa diciutkan (laptop)
  const ringkas = (nilai) => {
    document.body.classList.toggle('nav-ringkas', nilai);
    try { localStorage.setItem('ponselia_nav', nilai ? '1' : '0'); } catch (e) { /* abaikan */ }
  };
  let awal = false;
  try { awal = localStorage.getItem('ponselia_nav') === '1'; } catch (e) { /* abaikan */ }
  ringkas(awal);
  const tutupLaci = () => document.body.classList.remove('laci-buka');
  document.getElementById('btnRingkas').addEventListener('click', () => {
    if (window.innerWidth < 768) return tutupLaci();
    ringkas(!document.body.classList.contains('nav-ringkas'));
  });
  // Laci menu di HP
  document.getElementById('btnMenuHp').addEventListener('click', () => document.body.classList.add('laci-buka'));
  document.getElementById('scrim').addEventListener('click', tutupLaci);
  document.querySelector('.nav').addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || window.innerWidth >= 768) return;
    const utama = MENU.find((m) => m.id === a.dataset.id);
    if (a.dataset.sub || (utama && !utama.sub)) tutupLaci();   // menu dengan submenu: biarkan terbuka agar submenu terlihat
  });
  window.addEventListener('hashchange', () => { if (window.innerWidth < 768 && !document.querySelector('.grp.open')) tutupLaci(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tutupLaci(); });

  // Popover pintasan dan notifikasi
  const pops = [['btnPintas', 'popPintas'], ['btnNotif', 'popNotif']];
  const tutupSemua = () => pops.forEach(([, p]) => { document.getElementById(p).hidden = true; });
  pops.forEach(([b, p]) => document.getElementById(b).addEventListener('click', (e) => {
    e.stopPropagation();
    const el = document.getElementById(p);
    const buka = el.hidden;
    tutupSemua();
    el.hidden = !buka;
  }));
  document.getElementById('popPintas').addEventListener('click', tutupSemua);
  document.getElementById('popNotif').addEventListener('click', tutupSemua);
  if (!window.__popTerpasang) {
    window.__popTerpasang = true;
    document.addEventListener('click', () => {
      ['popPintas', 'popNotif'].forEach((p) => { const el = document.getElementById(p); if (el) el.hidden = true; });
    });
    // Tooltip grafik
    document.addEventListener('mousemove', (e) => {
      const tip = document.getElementById('tip');
      if (!tip) return;
      const el = e.target.closest ? e.target.closest('[data-tip]') : null;
      if (!el) { tip.hidden = true; return; }
      tip.textContent = el.dataset.tip;
      tip.hidden = false;
      const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
      tip.style.left = x + 'px';
      tip.style.top = (e.clientY + 16) + 'px';
    });
  }
  segarkanNotif();
}

// Lonceng: stok hampir habis dan servis yang belum selesai
async function segarkanNotif() {
  const pop = document.getElementById('popNotif');
  const lencana = document.getElementById('jmlNotif');
  if (!pop || !lencana) return;
  const [b, s] = await Promise.all([
    db.from('barang').select('stok,stok_min').eq('aktif', true),
    db.from('servis').select('id').is('tanggal_selesai', null).is('tanggal_cancel', null).limit(5000)
  ]);
  const nStok = b.error ? 0 : (b.data || []).filter(stokRendah).length;
  const nServis = s.error ? 0 : (s.data || []).length;
  const total = nStok + nServis;
  const lS = document.getElementById('lencServis'), lK = document.getElementById('lencStok');
  if (lS) { lS.textContent = nServis > 99 ? '99+' : nServis; lS.hidden = !nServis; }
  if (lK) { lK.textContent = nStok > 99 ? '99+' : nStok; lK.hidden = !nStok; }
  lencana.textContent = total > 99 ? '99+' : total;
  lencana.hidden = total === 0;
  pop.innerHTML = total
    ? `${nServis ? `<a href="#/servis/status"><b>${nServis}</b> servis belum selesai</a>` : ''}${nStok ? `<a href="#/stok"><b>${nStok}</b> barang stok hampir habis</a>` : ''}`
    : '<span class="muted" style="padding:8px 12px;display:block">Tidak ada pemberitahuan.</span>';
}

function renderHalaman() {
  if (!content || !document.body.contains(content)) return;
  segarkanNotif();
  const bagian = (location.hash || '#/dashboard').replace(/^#\//, '').split('/');
  const halaman = bagian[0] || 'dashboard';
  const param = bagian[1];
  const param2 = bagian[2];

  document.querySelectorAll('.nav a, .bar-hp a').forEach((a) =>
    a.classList.toggle('active', a.dataset.id === halaman));
  const grupAktif = MENU.find((m) => m.id === halaman && m.sub);
  const sub = grupAktif ? (halaman === 'servis' && param === 'ubah' ? 'daftar' : (param || grupAktif.sub[0].id)) : null;
  document.querySelectorAll('.grp').forEach((g) =>
    g.classList.toggle('open', g.dataset.id === halaman));
  document.querySelectorAll('.subnav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.sub === sub && a.closest('.grp').dataset.id === halaman));
  window.scrollTo(0, 0);

  if (halaman === 'dashboard') return viewDashboard();
  if (halaman === 'servis') {
    if (param === 'status') return viewStatusServis();
    if (param === 'nota') return viewNotaServis(param2);
    if (param === 'daftar') return viewServisDaftar();
    if (param === 'ubah' && param2) return viewServis(param2);
    return viewServis();
  }
  if (halaman === 'pengeluaran') return viewPengeluaran();
  if (halaman === 'customer') return param ? viewCustomerDetail(param) : viewCustomerList();
  if (halaman === 'pembelian') {
    if (param === 'baru') return viewPembelianForm();
    if (param === 'revisi' && param2) return viewPembelianForm(param2);
    if (param === 'lihat' && param2) return viewPembelianLihat(param2);
    return viewPembelianList();
  }
  if (halaman === 'stok') {
    if (param === 'riwayat') return viewStokRiwayat();
    if (param === 'penyesuaian') return viewStokPenyesuaian();
    return viewStokDaftar();
  }
  if (halaman === 'laporan') return viewLaporan(param);
  if (halaman === 'pengaturan') {
    if (param === 'tampilan') return viewTampilan();
    if (param === 'persentase') return viewPersentase();
    if (param === 'kategori') return viewKategoriPengeluaran();
    if (param === 'nota') return viewPengNota();
    if (param === 'impor') return viewImpor();
    return viewPembayaran();
  }
  location.hash = '#/dashboard';
}

/* ---------- Pengaturan > Impor data servis lama ---------- */
// Pembaca .xlsx sederhana (tanpa pustaka luar): zip -> sharedStrings, styles, sheet pertama
async function bacaZip(buf) {
  const dv = new DataView(buf);
  const u8 = new Uint8Array(buf);
  let e = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('File bukan .xlsx yang valid.');
  const jml = dv.getUint16(e + 10, true);
  let p = dv.getUint32(e + 16, true);
  const dec = new TextDecoder('utf-8');
  const files = {};
  for (let n = 0; n < jml; n++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const metode = dv.getUint16(p + 10, true);
    const ukuranZip = dv.getUint32(p + 20, true);
    const lenNama = dv.getUint16(p + 28, true), lenEx = dv.getUint16(p + 30, true), lenKom = dv.getUint16(p + 32, true);
    const lokal = dv.getUint32(p + 42, true);
    const nama = dec.decode(u8.subarray(p + 46, p + 46 + lenNama));
    p += 46 + lenNama + lenEx + lenKom;
    if (!/^xl\/(workbook\.xml|sharedStrings\.xml|styles\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^/]+\.xml)$/.test(nama)) continue;
    const mulai = lokal + 30 + dv.getUint16(lokal + 26, true) + dv.getUint16(lokal + 28, true);
    const data = u8.subarray(mulai, mulai + ukuranZip);
    if (metode === 0) files[nama] = dec.decode(data);
    else if (metode === 8) {
      const hasil = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
      files[nama] = dec.decode(hasil);
    }
  }
  return files;
}
const xmlDoc = (s) => new DOMParser().parseFromString(s, 'application/xml');
const kolomIdx = (ref) => { const h = /^[A-Z]+/.exec(ref)[0]; let n = 0; for (const c of h) n = n * 26 + c.charCodeAt(0) - 64; return n - 1; };

async function bacaXlsx(buf) {
  const f = await bacaZip(buf);
  const strings = [];
  if (f['xl/sharedStrings.xml']) {
    xmlDoc(f['xl/sharedStrings.xml']).querySelectorAll('si').forEach((si) => {
      strings.push([...si.querySelectorAll('t')].map((t) => t.textContent).join(''));
    });
  }
  // gaya sel: mana yang berformat tanggal
  const adaTanggal = [];
  if (f['xl/styles.xml']) {
    const st = xmlDoc(f['xl/styles.xml']);
    const kode = {};
    st.querySelectorAll('numFmts > numFmt').forEach((n) => { kode[n.getAttribute('numFmtId')] = n.getAttribute('formatCode') || ''; });
    st.querySelectorAll('cellXfs > xf').forEach((x) => {
      const id = Number(x.getAttribute('numFmtId') || 0);
      let tgl = (id >= 14 && id <= 22) || (id >= 45 && id <= 47);
      if (kode[id]) tgl = /[dmy]/i.test(kode[id].replace(/"[^"]*"|\[[^\]]*\]|\\./g, ''));
      adaTanggal.push(tgl);
    });
  }
  let jalur = 'xl/worksheets/sheet1.xml';
  if (!f[jalur]) jalur = Object.keys(f).find((k) => /^xl\/worksheets\//.test(k));
  if (!jalur) throw new Error('Lembar kerja tidak ditemukan di file.');
  const rows = [];
  xmlDoc(f[jalur]).querySelectorAll('sheetData > row').forEach((rw) => {
    const baris = [];
    rw.querySelectorAll(':scope > c').forEach((c) => {
      const t = c.getAttribute('t');
      const vEl = c.querySelector(':scope > v');
      let v = vEl ? vEl.textContent : null;
      let jenis = 'kosong';
      if (t === 's') { v = strings[Number(v)]; jenis = 's'; }
      else if (t === 'inlineStr') { v = [...c.querySelectorAll('is t')].map((x) => x.textContent).join(''); jenis = 's'; }
      else if (t === 'str') jenis = 's';
      else if (t === 'b' || t === 'e') { v = null; }
      else if (v !== null && v !== '') {
        v = Number(v); jenis = adaTanggal[Number(c.getAttribute('s') || 0)] ? 'd' : 'n';
      }
      if (v === null || v === '') return;
      baris[kolomIdx(c.getAttribute('r'))] = { v, jenis };
    });
    rows.push(baris);
  });
  return rows;
}
function bacaCsv(teks) {
  const sep = (teks.split('\n')[0].match(/;/g) || []).length > (teks.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
  const rows = []; let baris = [], sel = '', q = false;
  const simpan = () => { baris.push(sel); sel = ''; };
  for (let i = 0; i < teks.length; i++) {
    const ch = teks[i];
    if (q) { if (ch === '"') { if (teks[i + 1] === '"') { sel += '"'; i++; } else q = false; } else sel += ch; }
    else if (ch === '"') q = true;
    else if (ch === sep) simpan();
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && teks[i + 1] === '\n') i++; simpan(); rows.push(baris); baris = []; }
    else sel += ch;
  }
  if (sel || baris.length) { simpan(); rows.push(baris); }
  return rows.map((r) => r.map((v) => (v === '' ? undefined : { v, jenis: 's' })));
}

const KOLOM_IMPOR = {
  tanggal: /^tanggal|^tgl/, nama: /^nama/, hp: /^(no\.?\s*)?(hp|telp|telepon|wa|whatsapp)$|^no\.?\s*hp|^nomor/,
  kerusakan: /^kerusakan|^keluhan/, merk: /^merk|^merek/, tipe: /^tipe|^type|^model/,
  hpp: /^hpp|^modal/, ongkir: /^ongkir/, biaya: /^omzet|^biaya|^harga|^total/
};
function petaKolomImpor(header) {
  const peta = {};
  header.forEach((h, i) => {
    const t = String(h ? h.v : '').trim().toLowerCase();
    if (!t) return;
    for (const k of Object.keys(KOLOM_IMPOR)) if (peta[k] === undefined && KOLOM_IMPOR[k].test(t)) { peta[k] = i; break; }
  });
  return peta;
}
const serialKeTanggal = (n) => { const d = new Date(Math.round((n - 25569) * 86400000)); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() }; };
const pad2 = (n) => String(n).padStart(2, '0');
function tanggalImpor(sel, balik) {
  if (!sel) return null;
  let y, m, d;
  if (sel.jenis === 'd') {
    ({ y, m, d } = serialKeTanggal(sel.v));
    // Excel membaca "1/11/2024" sebagai 11 Januari: tukar hari dan bulan bila hari <= 12
    if (balik && d <= 12 && d !== m) { const t = d; d = m; m = t; }
  } else {
    const x = /^\s*(\d{1,2})\D+(\d{1,2})\D+(\d{4})\s*$/.exec(String(sel.v));
    if (!x) return null;
    d = Number(x[1]); m = Number(x[2]); y = Number(x[3]);
  }
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const tes = new Date(Date.UTC(y, m - 1, d));
  if (tes.getUTCMonth() !== m - 1) return null;
  return `${y}-${pad2(m)}-${pad2(d)}`;
}
function angkaImpor(sel) {
  if (!sel) return 0;
  if (typeof sel.v === 'number') return Math.round(sel.v);
  const t = String(sel.v).replace(/rp|\s/gi, '').replace(/\./g, '').replace(',', '.');
  const n = Number(t);
  return Number.isFinite(n) ? Math.round(n) : NaN;
}
const rapikanSpasi = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const kapitalKata = (s) => rapikanSpasi(s).split(' ').map((w) => {
  if (/^\d+[gG]$/.test(w)) return w.toUpperCase();            // 5g -> 5G
  if (/^\d/.test(w)) return w.toLowerCase();                  // 7i, 10c tetap huruf kecil
  if (/\d/.test(w)) return w.toUpperCase();                   // a05 -> A05
  return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
}).join(' ');
function rapikanMerk(s) {
  const t = rapikanSpasi(s);
  if (!t) return null;
  return MERK_HP.find((m) => m.toLowerCase() === t.toLowerCase()) || kapitalKata(t);
}
const kapitalAwal = (s) => { const t = rapikanSpasi(s); return t.charAt(0).toUpperCase() + t.slice(1); };
const KUNCI_IMPOR = (r) => [r.tanggal, r.hp || String(r.nama || '').toLowerCase(), r.tipe.toLowerCase(), r.biaya, r.kerusakan.toLowerCase()].join('|');

function olahBarisImpor(rows, balik) {
  let h = rows.findIndex((r) => r && Object.keys(petaKolomImpor(r)).length >= 4);
  if (h < 0) throw new Error('Baris judul kolom tidak ditemukan. Pastikan ada kolom TANGGAL, NAMA, NO HP, KERUSAKAN, MERK HP, TIPE HP, HPP, ONGKIR, dan OMZET.');
  const peta = petaKolomImpor(rows[h]);
  const wajib = ['tanggal', 'kerusakan', 'biaya'];
  const hilang = wajib.filter((k) => peta[k] === undefined);
  if (hilang.length) throw new Error('Kolom wajib tidak ditemukan: ' + hilang.join(', ') + '.');
  const hari = hariIni();
  const hasil = [];
  for (let i = h + 1; i < rows.length; i++) {
    const r = rows[i] || [];
    const ambil = (k) => (peta[k] === undefined ? undefined : r[peta[k]]);
    if (!r.some((c) => c && String(c.v).trim() !== '')) continue;
    const err = [], warn = [];
    const tanggal = tanggalImpor(ambil('tanggal'), balik);
    if (!tanggal) err.push('Tanggal tidak terbaca');
    else if (tanggal > hari) err.push('Tanggal di masa depan');
    else if (tanggal < '2015-01-01') err.push('Tanggal terlalu lama');
    const biaya = angkaImpor(ambil('biaya'));
    const hpp = angkaImpor(ambil('hpp'));
    const ongkir = angkaImpor(ambil('ongkir'));
    if (Number.isNaN(biaya) || biaya < 0) err.push('Omzet tidak valid');
    if (Number.isNaN(hpp) || hpp < 0) err.push('HPP tidak valid');
    if (Number.isNaN(ongkir) || ongkir < 0) err.push('Ongkir tidak valid');
    const nama = kapitalKata(ambil('nama') ? ambil('nama').v : '');
    let hp = rapikanHp(ambil('hp') ? ambil('hp').v : '');
    if (hp && (hp.length < 9 || hp.length > 14)) { warn.push('Nomor HP tidak wajar, diabaikan'); hp = ''; }
    const kerusakan = kapitalAwal(ambil('kerusakan') ? ambil('kerusakan').v : '');
    if (!kerusakan) warn.push('Kerusakan kosong');
    const tipe = kapitalKata(ambil('tipe') ? ambil('tipe').v : '') || '-';
    const rec = {
      baris: i + 1, tanggal, nama, hp, kerusakan: kerusakan || '-', merk: rapikanMerk(ambil('merk') ? ambil('merk').v : ''), tipe,
      biaya: Number.isNaN(biaya) ? 0 : biaya, hpp: Number.isNaN(hpp) ? 0 : hpp, ongkir: Number.isNaN(ongkir) ? 0 : ongkir, err, warn
    };
    rec.profit = rec.biaya - rec.hpp - rec.ongkir;
    if (!err.length && rec.profit < 0) warn.push('Rugi (HPP lebih besar dari omzet)');
    if (!err.length && rec.biaya === 0) warn.push('Omzet 0');
    hasil.push(rec);
  }
  return { rows: hasil, peta };
}

async function muatSemua(tabel, kolom, saring) {
  const semua = [];
  for (let a = 0; ; a += 1000) {
    let q = db.from(tabel).select(kolom);
    if (saring) q = saring(q);
    const { data, error } = await q.range(a, a + 999);
    if (error) throw error;
    semua.push(...data);
    if (data.length < 1000) break;
  }
  return semua;
}

async function viewImpor() {
  content.innerHTML = `<h1>Pengaturan</h1>${subTabs('impor', 'pengaturan')}
    <div class="card">
      <h2>Impor data servis lama</h2>
      <p class="muted">Pilih file Excel (.xlsx) atau CSV berisi data servis lama. File dibaca langsung di browser ini dan baru disimpan setelah Anda menekan tombol impor.</p>
      <p class="muted kecil">Kolom yang dikenali: TANGGAL, NAMA, NO HP, KERUSAKAN, MERK HP, TIPE HP, HPP (atau HPP PART), ONGKIR, OMZET. Kolom PROFIT dan % PROFIT dihitung ulang oleh app. Semua transaksi masuk berstatus <b>Selesai</b> dan tidak mengurangi stok barang.</p>
      <div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">
        <input type="file" id="berkasImpor" accept=".xlsx,.csv,.txt">
        <label class="cekitem"><input type="checkbox" id="balikTanggal" checked> Perbaiki tanggal yang terbalik (hari &harr; bulan)</label>
      </div>
      <div class="error" id="imporError" hidden></div>
    </div>
    <div id="imporHasil"></div>
    <div class="card" id="imporRiwayat"><div class="muted">Memuat riwayat impor...</div></div>`;
  const inFile = document.getElementById('berkasImpor');
  const inBalik = document.getElementById('balikTanggal');
  const err = document.getElementById('imporError');
  const hasilEl = document.getElementById('imporHasil');
  let barisMentah = null;

  const tampilRiwayat = async () => {
    const el = document.getElementById('imporRiwayat');
    try {
      const rows = await muatSemua('servis', 'impor_batch,tanggal_masuk,biaya', (q) => q.not('impor_batch', 'is', null));
      const per = {};
      rows.forEach((r) => { const b = per[r.impor_batch] = per[r.impor_batch] || { n: 0, a: r.tanggal_masuk, z: r.tanggal_masuk, omzet: 0 }; b.n++; b.omzet += Number(r.biaya || 0); if (r.tanggal_masuk < b.a) b.a = r.tanggal_masuk; if (r.tanggal_masuk > b.z) b.z = r.tanggal_masuk; });
      const ks = Object.keys(per).sort().reverse();
      el.innerHTML = `<h2>Riwayat impor</h2>` + (ks.length ? `<div class="tabel-geser"><table><thead><tr><th>Kode impor</th><th>Rentang tanggal</th><th class="num">Transaksi</th><th class="num">Omzet</th><th></th></tr></thead><tbody>${ks.map((k) =>
        `<tr><td>${esc(k)}</td><td>${tglIndo(per[k].a)} &ndash; ${tglIndo(per[k].z)}</td><td class="num">${per[k].n}</td><td class="num">${rupiah(per[k].omzet)}</td><td><button class="btn small bahaya-teks" data-batal-impor="${esc(k)}">Batalkan impor</button></td></tr>`).join('')}</tbody></table></div>` : '<div class="muted">Belum ada impor.</div>');
    } catch (e) {
      el.innerHTML = `<h2>Riwayat impor</h2><div class="muted">${/impor_batch/.test(pesanError(e)) ? 'Jalankan migrasi-impor.sql di Supabase terlebih dulu.' : esc(pesanError(e))}</div>`;
    }
  };
  document.getElementById('imporRiwayat').addEventListener('click', async (ev) => {
    const b = ev.target.closest('[data-batal-impor]');
    if (!b) return;
    const kode = b.dataset.batalImpor;
    if (!confirm(`Batalkan impor ${kode}?\nSemua transaksi hasil impor ini akan dihapus, begitu juga customer yang dibuat oleh impor ini bila belum dipakai transaksi lain.`)) return;
    b.disabled = true;
    try {
      const d1 = await db.from('servis').delete().eq('impor_batch', kode);
      if (d1.error) throw d1.error;
      const cs = await muatSemua('customers', 'id', (q) => q.eq('impor_batch', kode));
      const dipakai = new Set((await muatSemua('servis', 'customer_id')).map((r) => r.customer_id));
      const hapus = cs.map((c) => c.id).filter((id) => !dipakai.has(id));
      for (let i = 0; i < hapus.length; i += 100) {
        const d2 = await db.from('customers').delete().in('id', hapus.slice(i, i + 100));
        if (d2.error) throw d2.error;
      }
      toast('Impor dibatalkan');
    } catch (e) { alert('Gagal membatalkan: ' + pesanError(e)); }
    tampilRiwayat();
  });

  const proses = async () => {
    err.hidden = true; hasilEl.innerHTML = '';
    if (!barisMentah) return;
    try {
      const { rows } = olahBarisImpor(barisMentah, inBalik.checked);
      if (!rows.length) throw new Error('Tidak ada baris data di file.');
      const [cust, servisAda] = await Promise.all([
        muatSemua('customers', 'id,nama,no_hp'),
        muatSemua('servis', 'tanggal_masuk,no_hp,nama_customer,tipe_hp,biaya,kerusakan')
      ]);
      // duplikat terhadap data yang sudah ada (hitung per kunci)
      const adaHitung = {};
      servisAda.forEach((s) => { const k = KUNCI_IMPOR({ tanggal: s.tanggal_masuk, hp: rapikanHp(s.no_hp), nama: (s.nama_customer === 'Pelanggan lama' ? '' : (s.nama_customer || '')), tipe: s.tipe_hp || '', biaya: Number(s.biaya), kerusakan: s.kerusakan || '' }); adaHitung[k] = (adaHitung[k] || 0) + 1; });
      const hpKeCust = {}; const namaKeCust = {};
      cust.forEach((c) => { const h = rapikanHp(c.no_hp); if (h) hpKeCust[h] = c; if (!namaKeCust[c.nama.toLowerCase()]) namaKeCust[c.nama.toLowerCase()] = c; });
      const baru = {}; // kunci -> {nama, no_hp}
      let dobel = 0, bentrokNama = 0;
      rows.forEach((r) => {
        r.status = r.err.length ? 'error' : 'ok';
        if (r.status === 'ok') {
          const k = KUNCI_IMPOR(r);
          if (adaHitung[k] > 0) { adaHitung[k]--; r.status = 'dobel'; dobel++; return; }
        }
        if (r.status !== 'ok') return;
        if (r.hp) {
          const c = hpKeCust[r.hp] || baru['hp:' + r.hp];
          if (c) { if (r.nama && c.nama.toLowerCase() !== r.nama.toLowerCase()) { r.warn.push(`Nomor ini terdaftar atas nama "${c.nama}"`); bentrokNama++; } r.cust = c; }
          else { const n = { nama: r.nama || 'Pelanggan lama', no_hp: r.hp, baru: true }; baru['hp:' + r.hp] = n; r.cust = n; }
        } else if (r.nama) {
          const c = namaKeCust[r.nama.toLowerCase()] || Object.values(baru).find((x) => x.nama.toLowerCase() === r.nama.toLowerCase());
          if (c) r.cust = c;
          else { const n = { nama: r.nama, no_hp: 'tanpa-hp-' + r.nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), baru: true }; baru['nama:' + r.nama.toLowerCase()] = n; r.cust = n; }
        } else {
          const c = Object.values(baru).find((x) => x.no_hp === 'tanpa-hp-umum') || cust.find((x) => x.no_hp === 'tanpa-hp-umum');
          if (c) r.cust = c;
          else { const n = { nama: 'Pelanggan lama', no_hp: 'tanpa-hp-umum', baru: true }; baru['umum'] = n; r.cust = n; }
        }
      });
      const siap = rows.filter((r) => r.status === 'ok');
      const salah = rows.filter((r) => r.status === 'error');
      const custBaru = [...new Set(siap.filter((r) => r.cust && r.cust.baru).map((r) => r.cust))];
      const tgls = siap.map((r) => r.tanggal).sort();
      const omzet = siap.reduce((a, r) => a + r.biaya, 0), profit = siap.reduce((a, r) => a + r.profit, 0);
      const adaWarn = siap.filter((r) => r.warn.length).length;
      hasilEl.innerHTML = `<div class="card">
        <h2>Pratinjau</h2>
        <div class="ringkas-status">
          <div class="rk"><small>Siap diimpor</small><strong>${siap.length}</strong><span class="muted kecil">${tgls.length ? tglIndo(tgls[0]) + ' – ' + tglIndo(tgls[tgls.length - 1]) : '-'}</span></div>
          <div class="rk"><small>Sudah ada (dilewati)</small><strong>${dobel}</strong></div>
          <div class="rk"><small>Salah (dilewati)</small><strong>${salah.length}</strong></div>
          <div class="rk"><small>Customer baru</small><strong>${custBaru.length}</strong></div>
          <div class="rk"><small>Total omzet</small><strong>${rupiah(omzet)}</strong></div>
          <div class="rk"><small>Total profit</small><strong>${rupiah(profit)}</strong></div>
        </div>
        ${adaWarn ? `<p class="muted kecil">${adaWarn} baris punya catatan (kuning). Tetap diimpor, tapi sebaiknya dicek.</p>` : ''}
        <div class="row" style="gap:8px;align-items:center;margin:10px 0;flex-wrap:wrap">
          <label class="cekitem"><input type="checkbox" id="hanyaMasalah"> Tampilkan hanya yang bermasalah / ada catatan</label>
        </div>
        <div class="tabel-geser" style="max-height:420px;overflow:auto"><table><thead><tr><th>Baris</th><th>Tanggal</th><th>Customer</th><th>HP</th><th>Kerusakan</th><th class="num">Omzet</th><th class="num">HPP</th><th class="num">Profit</th><th>Catatan</th></tr></thead><tbody id="imporBody"></tbody></table></div>
        <div class="row" style="margin-top:12px;gap:10px;align-items:center;flex-wrap:wrap">
          <button class="btn" id="btnImpor" ${siap.length ? '' : 'disabled'}>Impor ${siap.length} transaksi</button>
          <span class="muted kecil" id="imporProg"></span>
        </div></div>`;
      const body = document.getElementById('imporBody');
      const gambar = () => {
        const hm = document.getElementById('hanyaMasalah').checked;
        body.innerHTML = rows.filter((r) => !hm || r.status !== 'ok' || r.warn.length).slice(0, 500).map((r) => {
          const cat = r.status === 'dobel' ? 'Sudah ada, dilewati' : [...r.err, ...r.warn].join('; ');
          const warna = r.status === 'error' ? 'color:#dc2626' : r.status === 'dobel' ? 'color:#6b7280' : r.warn.length ? 'color:#b45309' : '';
          return `<tr><td>${r.baris}</td><td>${r.tanggal ? tglIndo(r.tanggal) : '-'}</td><td>${esc(r.nama || '-')}</td><td>${esc(r.hp || '-')}</td><td>${esc(r.kerusakan)}<div class="muted kecil">${esc([r.merk, r.tipe].filter(Boolean).join(' '))}</div></td><td class="num">${rupiah(r.biaya)}</td><td class="num">${rupiah(r.hpp)}</td><td class="num">${rupiah(r.profit)}</td><td class="kecil" style="${warna}">${esc(cat)}</td></tr>`;
        }).join('') + (rows.length > 500 && !hm ? `<tr><td colspan="9" class="muted center">Menampilkan 500 baris pertama dari ${rows.length}.</td></tr>` : '');
      };
      gambar();
      document.getElementById('hanyaMasalah').addEventListener('change', gambar);
      document.getElementById('btnImpor').addEventListener('click', () => simpanImpor(siap, custBaru, document.getElementById('btnImpor'), document.getElementById('imporProg'), tampilRiwayat, hasilEl));
    } catch (e) { err.textContent = e.message || pesanError(e); err.hidden = false; }
  };

  inFile.addEventListener('change', async () => {
    const f = inFile.files[0];
    barisMentah = null; hasilEl.innerHTML = ''; err.hidden = true;
    if (!f) return;
    try {
      barisMentah = /\.xlsx$/i.test(f.name) ? await bacaXlsx(await f.arrayBuffer()) : bacaCsv(await f.text());
      await proses();
    } catch (e) { err.textContent = 'File tidak bisa dibaca: ' + (e.message || e); err.hidden = false; }
  });
  inBalik.addEventListener('change', proses);
  tampilRiwayat();
}

async function simpanImpor(siap, custBaru, btn, prog, selesai, hasilEl) {
  if (!confirm(`Impor ${siap.length} transaksi servis${custBaru.length ? ` dan buat ${custBaru.length} customer baru` : ''}?`)) return;
  btn.disabled = true;
  const now = new Date();
  const batch = `IMP-${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(now.getDate())}-${pad2(now.getHours())}${pad2(now.getMinutes())}${pad2(now.getSeconds())}`;
  let masuk = 0;
  try {
    // 1) customer baru
    prog.textContent = 'Membuat customer...';
    for (let i = 0; i < custBaru.length; i += 200) {
      const potong = custBaru.slice(i, i + 200);
      const { data, error } = await db.from('customers').insert(potong.map((c) => ({ nama: c.nama, no_hp: c.no_hp, impor_batch: batch }))).select('id,no_hp');
      if (error) throw error;
      data.forEach((d) => { const c = potong.find((x) => x.no_hp === d.no_hp); if (c) c.id = d.id; });
    }
    // 2) nomor servis: lanjutkan dari nomor yang sudah ada per hari
    const ada = await muatSemua('servis', 'no_servis', (q) => q.like('no_servis', 'SV-%'));
    const terakhir = {};
    ada.forEach((r) => { const m = /^(SV-\d{8}-)(\d+)$/.exec(r.no_servis || ''); if (m) terakhir[m[1]] = Math.max(terakhir[m[1]] || 0, Number(m[2])); });
    const urut = siap.slice().sort((a, b) => (a.tanggal === b.tanggal ? a.baris - b.baris : a.tanggal < b.tanggal ? -1 : 1));
    const payload = urut.map((r) => {
      const pre = 'SV-' + r.tanggal.replace(/-/g, '') + '-';
      terakhir[pre] = (terakhir[pre] || 0) + 1;
      return {
        no_servis: pre + String(terakhir[pre]).padStart(3, '0'),
        customer_id: r.cust.id, tanggal_masuk: r.tanggal, nama_customer: r.cust.nama, no_hp: r.hp || '',
        merk_hp: r.merk, tipe_hp: r.tipe, kerusakan: r.kerusakan, ket_kerusakan: r.kerusakan,
        jenis_kerusakan: jenisKerusakanServis({ kerusakan: r.kerusakan }),
        biaya: r.biaya, hpp: r.hpp, ongkir: r.ongkir, profit: r.profit, sparepart: [],
        persen_teknisi: 0, bagian_teknisi: 0,
        tanggal_proses: r.tanggal, tanggal_selesai: r.tanggal,
        created_at: r.tanggal + 'T12:00:00+07:00', impor_batch: batch
      };
    });
    for (let i = 0; i < payload.length; i += 200) {
      prog.textContent = `Menyimpan transaksi... ${masuk} / ${payload.length}`;
      const { error } = await db.from('servis').insert(payload.slice(i, i + 200));
      if (error) throw error;
      masuk += Math.min(200, payload.length - i);
    }
    prog.textContent = '';
    hasilEl.innerHTML = `<div class="card"><h2>Impor selesai</h2><p>${masuk} transaksi servis dan ${custBaru.length} customer baru berhasil dimasukkan (kode impor <b>${esc(batch)}</b>).</p>
      <p class="muted kecil">Lihat hasilnya di Servis &gt; Daftar transaksi. Kalau ada yang keliru, batalkan lewat Riwayat impor di bawah.</p>
      <a class="btn" href="#/servis/daftar">Buka daftar transaksi</a></div>`;
  } catch (e) {
    const p = pesanError(e);
    prog.textContent = '';
    hasilEl.insertAdjacentHTML('afterbegin', `<div class="card"><div class="error">Impor berhenti: ${/impor_batch/.test(p) ? 'kolom impor_batch belum ada. Jalankan migrasi-impor.sql di Supabase, lalu ulangi.' : esc(p)}${masuk ? `<br>${masuk} transaksi sudah masuk (kode impor ${esc(batch)}). Batalkan lewat Riwayat impor, atau ulangi impor: baris yang sudah masuk akan dilewati.` : ''}</div></div>`);
    btn.disabled = false;
  }
  selesai();
}

function viewBelumAda(judul) {
  content.innerHTML = `<h1>${esc(judul)}</h1>
    <div class="card center muted">Menu ini akan dibuat pada tahap berikutnya.</div>`;
}

function tampilkanError(el, err) {
  el.innerHTML = `<div class="card"><div class="error">Gagal memuat data: ${esc(pesanError(err))}</div></div>`;
}

/* ---------- Dashboard ---------- */
/* ---------- Dashboard ---------- */
const NAMA_BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const NAMA_BULAN_PDK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function ringkasUang(n) {
  const a = Math.abs(n);
  const s = n < 0 ? '-' : '';
  if (a >= 1e9) return s + (a / 1e9).toFixed(1).replace('.', ',') + 'M';
  if (a >= 1e6) return s + (a / 1e6).toFixed(1).replace('.', ',') + 'Jt';
  if (a >= 1e3) return s + Math.round(a / 1e3) + 'Rb';
  return String(n);
}

// Skala sumbu Y yang rapi: [maks, langkah]
function skalaY(maks) {
  if (!(maks > 0)) return [100000, 25000];
  const kasar = maks / 4;
  const pangkat = Math.pow(10, Math.floor(Math.log10(kasar)));
  const langkah = [1, 2, 2.5, 5, 10].map((k) => k * pangkat).find((x) => x >= kasar);
  return [langkah * 4, langkah];
}

const kartuStat = (judul, nilai, warna, foot, href) => `
  <div class="kst">
    <div class="kst-judul"><span>${judul}</span>${href ? `<a href="${href}" title="Buka ${judul}">${ikon('link')}</a>` : ''}</div>
    <div class="kst-nilai">${nilai}</div>
    <div class="kst-bar"><i style="width:${Math.max(0, Math.min(100, warna.isi))}%;background:var(--bar-${warna.c})"></i></div>
    <div class="kst-foot">${foot}</div>
  </div>`;

async function viewDashboard() {
  content.innerHTML = `<h1 class="judul-halaman">Dashboard</h1><div id="dash" class="muted">Memuat...</div>`;
  const hari = hariIni();
  const thn = Number(hari.slice(0, 4));
  const bln = Number(hari.slice(5, 7));
  const kunciBulan = (y, m) => `${y}-${String(m).padStart(2, '0')}`;
  const ini = kunciBulan(thn, bln);
  const lalu = bln === 1 ? kunciBulan(thn - 1, 12) : kunciBulan(thn, bln - 1);
  const awalData = (bln === 1 ? `${thn - 1}-12` : `${thn}-01`) + '-01';

  const [sv, beli, terbaru, barang, berjalan, keluarQ] = await Promise.all([
    db.from('servis').select('customer_id,tanggal_masuk,biaya,profit,hpp,ongkir,bagian_teknisi,tanggal_cancel').gte('tanggal_masuk', awalData).limit(5000),
    db.from('pembelian').select('tanggal,total').gte('tanggal', lalu + '-01').limit(2000),
    db.from('servis').select('id,tanggal_masuk,nama_customer,merk_hp,tipe_hp,kerusakan,biaya,profit,tanggal_cancel')
      .order('tanggal_masuk', { ascending: false }).order('created_at', { ascending: false }).limit(5),
    db.from('barang').select('id,nama,satuan,stok,stok_min').eq('aktif', true),
    db.from('servis').select('id').is('tanggal_selesai', null).is('tanggal_cancel', null).limit(5000),
    db.from('pengeluaran').select('tanggal,jumlah').gte('tanggal', lalu + '-01').limit(5000)
  ]);
  const dash = document.getElementById('dash');
  if (sv.error || terbaru.error) return tampilkanError(dash, sv.error || terbaru.error);

  const semua = (sv.data || []).filter((r) => !r.tanggal_cancel);
  const bulanDari = (k) => semua.filter((r) => String(r.tanggal_masuk).slice(0, 7) === k);
  const rIni = bulanDari(ini);
  const rLalu = bulanDari(lalu);
  const jml = (rows, f) => rows.reduce((t, r) => t + Number(r[f] || 0), 0);
  const unik = (rows) => new Set(rows.map((r) => r.customer_id)).size;
  const bIni = (beli.data || []).filter((r) => String(r.tanggal).slice(0, 7) === ini);
  const bLalu = (beli.data || []).filter((r) => String(r.tanggal).slice(0, 7) === lalu);
  const daftarBarang = barang.error ? [] : (barang.data || []);
  const menipis = daftarBarang.filter(stokRendah).sort((a, b) => Number(a.stok) - Number(b.stok));
  const kIni = (keluarQ.error ? [] : (keluarQ.data || [])).filter((r) => String(r.tanggal).slice(0, 7) === ini);
  const kLalu = (keluarQ.error ? [] : (keluarQ.data || [])).filter((r) => String(r.tanggal).slice(0, 7) === lalu);
  const nBerjalan = berjalan.error ? 0 : (berjalan.data || []).length;

  const omzet = jml(rIni, 'biaya'), omzetL = jml(rLalu, 'biaya');
  const profit = jml(rIni, 'profit'), profitL = jml(rLalu, 'profit');
  const rata = rIni.length ? Math.round(omzet / rIni.length) : 0;
  const rataL = rLalu.length ? Math.round(omzetL / rLalu.length) : 0;
  const pct = (a, b) => (b > 0 ? `${a >= b ? '+' : ''}${Math.round(((a - b) / b) * 100)}%` : 'baru');
  const bandingkan = (a, b, fmt) => `Bulan lalu ${fmt(b)} (${pct(a, b)})`;
  const isi = (a, b) => (b > 0 ? (a / b) * 100 : (a > 0 ? 100 : 0));
  const angka = (n) => String(n);

  const kartu1 = [
    kartuStat('Omzet', rupiah(omzet), { c: 'hijau', isi: isi(omzet, omzetL) }, bandingkan(omzet, omzetL, rupiah), '#/laporan'),
    kartuStat('Servis', rIni.length, { c: 'biru', isi: isi(rIni.length, rLalu.length) }, bandingkan(rIni.length, rLalu.length, angka), '#/servis/status'),
    kartuStat('Profit', rupiah(profit), { c: 'oranye', isi: isi(profit, profitL) }, bandingkan(profit, profitL, rupiah), '#/laporan'),
    kartuStat('Rata-rata servis', rupiah(rata), { c: 'merah', isi: isi(rata, rataL) }, bandingkan(rata, rataL, rupiah), '#/servis')
  ].join('');
  const kartu2 = [
    kartuStat('Servis berjalan', nBerjalan, { c: 'hijau', isi: nBerjalan ? 100 : 0 }, 'Belum selesai dan belum dibatalkan', '#/servis/status'),
    kartuStat('Pembelian', rupiah(jml(bIni, 'total')), { c: 'biru', isi: isi(jml(bIni, 'total'), jml(bLalu, 'total')) }, bandingkan(jml(bIni, 'total'), jml(bLalu, 'total'), rupiah), '#/pembelian'),
    kartuStat('Customer aktif', unik(rIni), { c: 'oranye', isi: isi(unik(rIni), unik(rLalu)) }, bandingkan(unik(rIni), unik(rLalu), angka), '#/customer'),
    kartuStat('Stok hampir habis', `<span class="${menipis.length ? 'stok-rendah' : ''}">${menipis.length}</span>`,
      { c: 'merah', isi: daftarBarang.length ? (menipis.length / daftarBarang.length) * 100 : 0 }, `Dari ${daftarBarang.length} barang aktif`, '#/stok')
  ].join('');

  const keluarIni = jml(kIni, 'jumlah'), keluarLalu = jml(kLalu, 'jumlah');
  const bersih = profit - jml(rIni, 'bagian_teknisi') - keluarIni;
  const bersihL = profitL - jml(rLalu, 'bagian_teknisi') - keluarLalu;
  const kartu3 = [
    kartuStat('Pengeluaran', rupiah(keluarIni), { c: 'merah', isi: isi(keluarIni, keluarLalu) }, bandingkan(keluarIni, keluarLalu, rupiah), '#/pengeluaran'),
    kartuStat('Laba bersih', `<span class="${bersih < 0 ? 'stok-rendah' : ''}">${rupiah(bersih)}</span>`, { c: 'hijau', isi: isi(Math.max(0, bersih), Math.max(0, bersihL)) }, bandingkan(bersih, bersihL, rupiah), '#/laporan')
  ].join('');

  /* ----- Donat: rincian omzet bulan ini ----- */
  const hpp = jml(rIni, 'hpp'), ongkir = jml(rIni, 'ongkir'), bagian = jml(rIni, 'bagian_teknisi');
  const laba = profit - bagian;
  const potong = [
    { n: 'Modal sparepart (HPP)', v: hpp, c: 's1' },
    { n: 'Ongkir', v: ongkir, c: 's2' },
    { n: 'Bagian teknisi', v: bagian, c: 's3' },
    { n: 'Laba toko', v: laba, c: 's4' }
  ];
  const totalPotong = potong.reduce((t, x) => t + Math.max(0, x.v), 0);
  const R = 70, K = 2 * Math.PI * R, CELAH = 2;
  let geser = 0;
  const arcs = totalPotong > 0 ? potong.filter((x) => x.v > 0).map((x) => {
    const panjang = (x.v / totalPotong) * K;
    const tampak = Math.max(0, panjang - (potong.filter((y) => y.v > 0).length > 1 ? CELAH : 0));
    const el = `<circle class="arc" cx="100" cy="100" r="${R}" fill="none" stroke="var(--${x.c})" stroke-width="26"
      stroke-dasharray="${tampak} ${K - tampak}" stroke-dashoffset="${-geser}" transform="rotate(-90 100 100)"
      data-tip="${esc(x.n)}: ${rupiah(x.v)} (${Math.round((x.v / totalPotong) * 100)}%)"></circle>`;
    geser += panjang;
    return el;
  }).join('') : '';

  /* ----- Batang: omzet dan profit per bulan ----- */
  const perBulan = Array.from({ length: 12 }, (_, i) => {
    const rows = semua.filter((r) => String(r.tanggal_masuk).slice(0, 7) === kunciBulan(thn, i + 1));
    return { omzet: jml(rows, 'biaya'), profit: jml(rows, 'profit') };
  });
  const [yMaks, yLangkah] = skalaY(Math.max(...perBulan.map((b) => Math.max(b.omzet, b.profit)), 0));
  const W = 720, H = 260, ML = 66, MR = 8, MT = 10, MB = 28;
  const pw = W - ML - MR, ph = H - MT - MB;
  const yPos = (v) => MT + ph - (Math.max(0, v) / yMaks) * ph;
  const grid = Array.from({ length: 5 }, (_, i) => {
    const v = yLangkah * i, y = yPos(v);
    return `<line x1="${ML}" x2="${W - MR}" y1="${y}" y2="${y}" class="gr"></line><text x="${ML - 6}" y="${y + 4}" text-anchor="end" class="sb">${ringkasUang(v)}</text>`;
  }).join('');
  const lebarGrup = pw / 12, lb = Math.min(16, (lebarGrup - 10) / 2);
  const batang = (x, v, warna, label) => {
    const h = (Math.max(0, v) / yMaks) * ph;
    if (h <= 0) return '';
    const y = MT + ph - h, r = Math.min(4, h, lb / 2);
    return `<path d="M${x} ${MT + ph} V${y + r} Q${x} ${y} ${x + r} ${y} H${x + lb - r} Q${x + lb} ${y} ${x + lb} ${y + r} V${MT + ph} Z" fill="var(--${warna})" class="bt" data-tip="${esc(label)}"></path>`;
  };
  const grup = perBulan.map((b, i) => {
    const cx = ML + lebarGrup * i + lebarGrup / 2;
    const nama = NAMA_BULAN[i] + ' ' + thn;
    return `<g>${batang(cx - lb - 1, b.omzet, 's1', `${nama}\nOmzet: ${rupiah(b.omzet)}`)}${batang(cx + 1, b.profit, 's2', `${nama}\nProfit: ${rupiah(b.profit)}`)}
      <text x="${cx}" y="${H - 8}" text-anchor="middle" class="sb ${i + 1 === bln ? 'kini' : ''}">${NAMA_BULAN_PDK[i]}</text></g>`;
  }).join('');

  dash.className = '';
  dash.innerHTML = `
    <div class="stat-grid">${kartu1}</div>
    <div class="stat-grid">${kartu2}</div>
    <div class="stat-grid">${kartu3}</div>

    <div class="chart-grid">
      <div class="card viz">
        <h2>Rincian Omzet Bulan Ini</h2>
        <div class="muted sub">${NAMA_BULAN[bln - 1]} ${thn}</div>
        <div class="donat-wrap">
          <svg viewBox="0 0 200 200" class="donat" role="img" aria-label="Rincian omzet bulan ini">
            <circle cx="100" cy="100" r="${R}" fill="none" stroke="var(--kosong)" stroke-width="26"></circle>
            ${arcs}
            <text x="100" y="96" text-anchor="middle" class="dn-k">Omzet</text>
            <text x="100" y="116" text-anchor="middle" class="dn-v">${ringkasUang(omzet)}</text>
          </svg>
          <ul class="legenda">${potong.map((x) => `<li><i style="background:var(--${x.c})"></i><span>${x.n}</span><b>${rupiah(x.v)}</b></li>`).join('')}</ul>
        </div>
        ${totalPotong === 0 ? '<p class="muted" style="margin:6px 0 0">Belum ada servis bulan ini.</p>' : ''}
      </div>
      <div class="card viz">
        <h2>Omzet per Bulan</h2>
        <div class="muted sub">${thn}</div>
        <div class="legenda-h"><span><i style="background:var(--s1)"></i>Omzet</span><span><i style="background:var(--s2)"></i>Profit</span></div>
        <svg viewBox="0 0 ${W} ${H}" class="batang-svg" role="img" aria-label="Omzet dan profit per bulan ${thn}">${grid}${grup}</svg>
      </div>
    </div>

    ${menipis.length ? `
    <div class="card">
      <h2>Stok hampir habis</h2>
      <div class="tablewrap"><table>
        <thead><tr><th>Barang</th><th class="num">Stok</th><th class="num">Minimum</th></tr></thead>
        <tbody>${menipis.slice(0, 8).map((b) => `<tr><td>${esc(b.nama)}</td>
          <td class="num stok-rendah">${Number(b.stok)} ${esc(b.satuan)}</td><td class="num">${Number(b.stok_min)}</td></tr>`).join('')}
        </tbody></table></div>
      <div class="row"><a class="btn ghost small" href="#/stok">Lihat daftar stok</a>
        <a class="btn small" href="#/pembelian/baru">+ Pembelian</a></div>
    </div>` : ''}
    <div class="card">
      <h2>5 servis terakhir</h2>
      ${(terbaru.data || []).length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>Tanggal</th><th>Customer</th><th>HP</th><th>Kerusakan</th><th class="num">Biaya</th><th class="num">Profit</th></tr></thead>
        <tbody>${terbaru.data.map((r) => `<tr>
          <td>${tglIndo(r.tanggal_masuk)}</td><td>${esc(r.nama_customer)}</td>
          <td>${esc(namaHp(r))}${r.tanggal_cancel ? ' <span class="badge batal">Batal</span>' : ''}</td>
          <td>${esc(r.kerusakan)}</td><td class="num">${rupiah(r.biaya)}</td><td class="num">${rupiah(r.profit)}</td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">Belum ada transaksi servis.</p>'}
      <div class="row"><a class="btn" href="#/servis" style="text-decoration:none">+ Servis baru</a></div>
    </div>`;
}

/* ---------- Servis (submenu: Catat transaksi, Status servis, Nota servis) ---------- */
function subTabs(aktif, grup = 'servis') {
  const m = MENU.find((x) => x.id === grup);
  return `<div class="subtabs">${m.sub.map((t) =>
    `<a href="${t.href}" class="${t.id === aktif ? 'active' : ''}">${t.label}</a>`).join('')}</div>`;
}

/* ---------- Servis > Status servis ---------- */
function statusServis(r) {
  if (r.tanggal_cancel) return { teks: 'Dibatalkan', kelas: 'batal' };
  if (r.tanggal_selesai) return { teks: 'Selesai', kelas: 'selesai' };
  if (r.tanggal_proses) return { teks: 'Diproses', kelas: 'proses' };
  return { teks: 'Menunggu', kelas: 'tunggu' };
}

const hariAntara = (a, b) => Math.max(0, Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000));
const BATAS_LAMBAT = 3; // hari; lebih dari ini ditandai merah

async function viewStatusServis() {
  content.innerHTML = `
    <h1 class="judul-halaman noprint">Status Servis</h1>
    ${subTabs('status')}
    <div class="ringkas-status" id="ringkasStatus"></div>
    <div class="card">
      <div class="chips-status" id="chipStatus"></div>
      ${kotakCari('cariStatus', 'Cari kode, nama, telepon, atau tipe HP')}
      <div id="listStatus" style="margin-top:14px" class="muted">Memuat...</div>
    </div>`;

  const box = document.getElementById('listStatus');
  let rows = [];
  let filter = '';

  const lama = (r) => {
    const st = statusServis(r).kelas;
    const akhir = st === 'selesai' ? r.tanggal_selesai : st === 'batal' ? r.tanggal_cancel : hariIni();
    return hariAntara(r.tanggal_masuk, akhir);
  };
  const berjalan = (r) => ['tunggu', 'proses'].includes(statusServis(r).kelas);

  const lamaHtml = (r) => {
    const n = lama(r), st = statusServis(r).kelas;
    if (st === 'batal') return `<span class="muted">${n} hari</span>`;
    if (st === 'selesai') return `<span class="lama-ok">${n} hari</span>`;
    return `<span class="${n > BATAS_LAMBAT ? 'lama-lambat' : ''}">${n === 0 ? 'Hari ini' : n + ' hari'}</span>`;
  };

  const tahap = (r) => {
    const st = statusServis(r).kelas, id = esc(r.id);
    if (st === 'tunggu') return `<button type="button" class="btn small" data-mulai="${id}">&#9654; Mulai proses</button>
      <button type="button" class="btn ghost small bahaya-teks" data-batal="${id}">Batalkan</button>`;
    if (st === 'proses') return `<button type="button" class="btn small hijau" data-selesai="${id}">&#10004; Tandai selesai</button>
      <button type="button" class="btn ghost small bahaya-teks" data-batal="${id}">Batalkan</button>
      <div class="muted kecil">Proses ${tglIndo(r.tanggal_proses)}</div>`;
    if (st === 'selesai') return `<button type="button" class="btn small wa" data-wa="${id}">Kabari WhatsApp</button>
      <div class="muted kecil">Selesai ${tglIndo(r.tanggal_selesai)}</div>`;
    return `<button type="button" class="btn ghost small" data-aktif="${id}">Aktifkan lagi</button>
      <div class="muted kecil">Batal ${tglIndo(r.tanggal_cancel)}</div>`;
  };

  const tbl = tabelRef(box, {
    kartu: true,
    urutAwal: 0, arahAwal: 'desc',
    kolom: [
      { t: 'Kode', sort: (r) => r.no_servis || '', sel: (r) => r.no_servis ? `<a class="kode" href="#/servis/nota/${esc(r.id)}">${esc(r.no_servis)}</a><br><span class="muted kecil">${tglIndo(r.tanggal_masuk)}</span>` : `<span class="muted">-</span><br><span class="muted kecil">${tglIndo(r.tanggal_masuk)}</span>` },
      { t: 'Customer', sort: (r) => String(r.nama_customer).toLowerCase(), sel: (r) => `${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span>` },
      { t: 'HP', sel: (r) => `${esc(namaHp(r))}<br><span class="muted">${esc(r.kerusakan)}</span>` },
      { t: 'Status', sort: (r) => statusServis(r).teks, sel: (r) => stDot(statusServis(r)) },
      { t: 'Lama', sort: lama, num: false, sel: lamaHtml },
      { t: 'Tahapan', kelas: 'tahap', sel: tahap }
    ],
    aksi: (r) => aksiIkon(r.id, ['lihat', 'edit']),
    kosong: '<p class="muted">Tidak ada servis yang cocok.</p>',
    catatan: 'Menampilkan maksimal 200 servis terbaru. Tombol tahapan mengisi tanggal hari ini; untuk koreksi tanggal klik ikon pensil. Ikon mata membuka nota.'
  });

  function gambarRingkas() {
    const hitung = (k) => rows.filter((r) => statusServis(r).kelas === k).length;
    const aktif = rows.filter(berjalan);
    const tertua = aktif.slice().sort((x, y) => lama(y) - lama(x))[0];
    const hariI = hariIni();
    document.getElementById('ringkasStatus').innerHTML = `
      <div class="rk biru"><small>Servis berjalan</small><strong>${aktif.length}</strong><span class="muted kecil">${hitung('tunggu')} menunggu, ${hitung('proses')} diproses</span></div>
      <div class="rk hijau"><small>Selesai hari ini</small><strong>${rows.filter((r) => r.tanggal_selesai === hariI && !r.tanggal_cancel).length}</strong><span class="muted kecil">${hitung('selesai')} selesai seluruhnya</span></div>
      <div class="rk ${tertua && lama(tertua) > BATAS_LAMBAT ? 'merah' : 'abu'}"><small>Terlama belum selesai</small><strong>${tertua ? (lama(tertua) === 0 ? 'Hari ini' : lama(tertua) + ' hari') : '-'}</strong><span class="muted kecil">${tertua ? esc((tertua.no_servis || '') + ' ' + tertua.nama_customer) : 'Tidak ada servis berjalan'}</span></div>`;
    const daftar = [['', 'Semua', rows.length], ['tunggu', 'Menunggu', hitung('tunggu')], ['proses', 'Diproses', hitung('proses')],
      ['selesai', 'Selesai', hitung('selesai')], ['batal', 'Batal', hitung('batal')]];
    document.getElementById('chipStatus').innerHTML = daftar.map(([k, t, n]) =>
      `<button type="button" class="chip ${filter === k ? 'on' : ''}" data-st="${k}">${t}<b>${n}</b></button>`).join('');
  }

  function gambar() {
    gambarRingkas();
    const kata = document.getElementById('cariStatus').value.trim().toLowerCase();
    tbl.gambar(rows.filter((r) => {
      if (filter && statusServis(r).kelas !== filter) return false;
      if (!kata) return true;
      return [r.no_servis, r.nama_customer, r.no_hp, r.merk_hp, r.tipe_hp, r.kerusakan].some((v) => String(v || '').toLowerCase().includes(kata));
    }));
  }

  async function muat() {
    const { data, error } = await db.from('servis')
      .select('id,no_servis,tanggal_masuk,tanggal_proses,tanggal_cancel,tanggal_selesai,nama_customer,no_hp,merk_hp,tipe_hp,kerusakan,sparepart,biaya,garansi')
      .order('tanggal_masuk', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) return tampilkanError(box, error);
    rows = data || [];
    gambar();
  }

  async function simpanTanggal(id, field, nilai) {
    const r = rows.find((x) => x.id === id);
    if (!r) return false;
    const baru = { ...r, [field]: nilai || null };
    if (baru.tanggal_proses && baru.tanggal_proses < baru.tanggal_masuk) {
      toast('Tanggal proses tidak boleh sebelum tanggal masuk');
      { gambar(); return false; }
    }
    if (baru.tanggal_cancel && baru.tanggal_selesai) {
      toast('Tanggal cancel dan tanggal selesai tidak bisa terisi bersamaan');
      { gambar(); return false; }
    }
    if (baru.tanggal_cancel && baru.tanggal_cancel < (baru.tanggal_proses || baru.tanggal_masuk)) {
      toast('Tanggal cancel tidak boleh sebelum tanggal proses atau tanggal masuk');
      { gambar(); return false; }
    }
    if (baru.tanggal_selesai && baru.tanggal_selesai < (baru.tanggal_proses || baru.tanggal_masuk)) {
      toast('Tanggal selesai tidak boleh sebelum tanggal proses atau tanggal masuk');
      { gambar(); return false; }
    }
    // Pembatalan mengembalikan stok sparepart; batal pembatalan memakainya lagi
    const berubahCancel = field === 'tanggal_cancel' && !!r.tanggal_cancel !== !!nilai;
    const spareServis = Array.isArray(r.sparepart) ? r.sparepart : [];
    if (berubahCancel && !nilai && spareServis.length) {
      const butuh = {};
      spareServis.forEach((s) => { butuh[s.barang_id] = -(Number(s.qty) || 0) + (butuh[s.barang_id] || 0); });
      let kurang = [];
      try { kurang = yangAkanMinus(await muatBarang(false), butuh); } catch (er) { /* abaikan, simpan tetap lanjut */ }
      if (kurang.length && !confirm('Stok tidak cukup untuk:\n- ' + kurang.join('\n- ') + '\n\nTetap batalkan pembatalan servis ini?')) { gambar(); return false; }
    }
    const { error } = await db.from('servis').update({ [field]: nilai || null }).eq('id', id);
    if (error) {
      toast('Gagal menyimpan: ' + pesanError(error));
      gambar(); return false;
    }
    r[field] = nilai || null;
    if (berubahCancel) {
      try {
        const keluar = {};
        if (!nilai) spareServis.forEach((s) => { keluar[s.barang_id] = (keluar[s.barang_id] || 0) + (Number(s.qty) || 0); });
        await sinkronMutasi('servis', id, Object.entries(keluar).map(([bid, q]) => ({
          tanggal: r.tanggal_masuk, barang_id: bid, jenis: 'servis', qty: -q,
          keterangan: `Servis ${r.nama_customer} - ${namaHp(r)}`
        })));
        toast(nilai ? 'Tersimpan, stok sparepart dikembalikan' : 'Tersimpan, stok sparepart dipakai lagi');
      } catch (er) {
        toast('Tanggal tersimpan, tetapi stok gagal diperbarui: ' + pesanError(er));
      }
      gambar(); return true;
    }
    toast('Tersimpan');
    gambar();
    return true;
  }


  function kabariWa(r) {
    kirimWaNota(r.id);
  }

  function bukaUbahTanggal(r) {
    const el = bukaModal('Ubah tanggal - ' + (r.no_servis || r.nama_customer), `
      <form id="formTgl" class="form-modal">
        <p class="muted" style="margin-top:0">${esc(r.nama_customer)} &middot; ${esc(namaHp(r))}<br>Masuk: ${tglIndo(r.tanggal_masuk)}</p>
        <label>Tanggal proses<input type="date" name="tanggal_proses" value="${esc(r.tanggal_proses || '')}"></label>
        <label>Tanggal selesai<input type="date" name="tanggal_selesai" value="${esc(r.tanggal_selesai || '')}"></label>
        <label>Tanggal cancel<input type="date" name="tanggal_cancel" value="${esc(r.tanggal_cancel || '')}"></label>
        <div class="row"><button class="btn" type="submit">Simpan</button><button class="btn ghost" type="button" data-tutup>Batal</button></div>
      </form>`);
    el.querySelector('#formTgl').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target;
      const ubah = ['tanggal_proses', 'tanggal_selesai', 'tanggal_cancel']
        .filter((k) => (f[k].value || null) !== (r[k] || null));
      // yang dikosongkan diproses lebih dulu agar aturan tanggal tidak saling bentrok
      ubah.sort((x, y) => (f[x].value ? 1 : 0) - (f[y].value ? 1 : 0));
      for (const k of ubah) {
        if (!(await simpanTanggal(r.id, k, f[k].value))) return;
      }
      tutupModal();
    });
  }

  box.addEventListener('click', (e) => {
    const ambil = (atr) => { const t = e.target.closest(`[${atr}]`); return t ? rows.find((x) => x.id === t.getAttribute(atr)) : null; };
    const lihat = e.target.closest('[data-lihat]');
    if (lihat) { location.hash = '#/servis/nota/' + lihat.dataset.lihat; return; }
    let r;
    if ((r = ambil('data-ubah'))) return bukaUbahTanggal(r);
    if ((r = ambil('data-mulai'))) return simpanTanggal(r.id, 'tanggal_proses', hariIni());
    if ((r = ambil('data-selesai'))) return simpanTanggal(r.id, 'tanggal_selesai', hariIni());
    if ((r = ambil('data-wa'))) return kabariWa(r);
    if ((r = ambil('data-batal'))) {
      if (confirm(`Batalkan servis ${r.nama_customer} - ${namaHp(r)}? Stok sparepart akan dikembalikan.`)) simpanTanggal(r.id, 'tanggal_cancel', hariIni());
      return;
    }
    if ((r = ambil('data-aktif'))) {
      if (confirm('Aktifkan kembali servis ini?')) simpanTanggal(r.id, 'tanggal_cancel', '');
    }
  });
  document.getElementById('chipStatus').addEventListener('click', (e) => {
    const c = e.target.closest('[data-st]');
    if (!c) return;
    filter = c.dataset.st;
    gambar();
  });
  document.getElementById('cariStatus').addEventListener('input', gambar);

  muat();
}

/* =====================================================
   KOMPONEN TABEL (gaya daftar: No, kode, tanggal, detail, aksi)
   ===================================================== */
const NAMA_AKSI = { lihat: 'Lihat', edit: 'Ubah', hapus: 'Hapus' };
const IKON_AKSI = { lihat: 'eye', edit: 'pencil', hapus: 'trash' };
const ATRIBUT_AKSI = { lihat: 'data-lihat', edit: 'data-ubah', hapus: 'data-hapus' };

const aksiIkon = (id, daftar = ['lihat', 'edit', 'hapus']) => `<span class="aksi-ik">${daftar.map((a) =>
  `<button type="button" class="ik-btn ${a === 'hapus' ? 'bahaya' : ''}" ${ATRIBUT_AKSI[a]}="${esc(id)}" title="${NAMA_AKSI[a]}" aria-label="${NAMA_AKSI[a]}">${ikon(IKON_AKSI[a])}</button>`).join('')}</span>`;

const kotakCari = (id, placeholder, filterHtml = '') => `
  <div class="bar-cari">
    <div class="cari-ref"><span class="cari-ik">${ikon('search')}</span><input id="${id}" type="search" placeholder="${esc(placeholder)}"></div>
    ${filterHtml}
  </div>`;

const stDot = (st) => `<span class="stdot ${st.kelas}">${st.teks}</span>`;
const kodeTeks = (v) => (v ? esc(v) : '<span class="muted">-</span>');

// kolom: [{ t, sort(r) -> nilai, num, kelas, sel(r, i) -> html }]
function tabelRef(box, { kolom, aksi, kosong, catatan = '', urutAwal = -1, arahAwal = 'desc', kartu = false }) {
  let idx = urutAwal, arah = arahAwal, terakhir = [], sembunyi = new Set();
  function terurut(rows) {
    const data = rows.slice();
    if (idx >= 0 && kolom[idx] && kolom[idx].sort) {
      const f = kolom[idx].sort, d = arah === 'asc' ? 1 : -1;
      data.sort((a, b) => {
        const x = f(a), y = f(b);
        return (typeof x === 'number' && typeof y === 'number'
          ? x - y : String(x ?? '').localeCompare(String(y ?? ''), 'id', { numeric: true })) * d;
      });
    }
    return data;
  }
  function gambar(rows) {
    terakhir = rows;
    const data = terurut(rows);
    const kol = kolom.map((k, i) => [k, i]).filter(([, i]) => !sembunyi.has(i));
    box.className = '';
    if (!data.length) { box.innerHTML = kosong || '<p class="muted">Tidak ada data.</p>'; return; }
    box.innerHTML = `<div class="tablewrap"><table class="tbl-ref ${kartu ? 'tbl-kartu' : ''}">
      <thead><tr><th class="c-no">No</th>${kol.map(([k, i]) => `<th class="${k.num ? 'num' : ''} ${k.sort ? 'urut' : ''}" ${k.sort ? `data-urut="${i}"` : ''}>${k.t}${k.sort
        ? `<span class="srt"><i class="${idx === i && arah === 'asc' ? 'on' : ''}">&#9650;</i><i class="${idx === i && arah === 'desc' ? 'on' : ''}">&#9660;</i></span>` : ''}</th>`).join('')}${aksi ? '<th class="c-aksi">Aksi</th>' : ''}</tr></thead>
      <tbody>${data.map((r, n) => `<tr>
        <td class="c-no">${n + 1}</td>
        ${kol.map(([k]) => `<td class="${k.num ? 'num' : ''} ${k.kelas || ''}" data-l="${esc(String(k.t).replace(/<[^>]*>/g, ''))}">${k.sel(r, n)}</td>`).join('')}
        ${aksi ? `<td class="c-aksi">${aksi(r)}</td>` : ''}</tr>`).join('')}</tbody></table></div>${catatan ? `<p class="muted" style="margin:8px 0 0">${catatan}</p>` : ''}`;
  }
  box.addEventListener('click', (e) => {
    const th = e.target.closest('th[data-urut]');
    if (!th) return;
    const i = Number(th.dataset.urut);
    if (idx === i) arah = arah === 'asc' ? 'desc' : 'asc'; else { idx = i; arah = 'asc'; }
    gambar(terakhir);
  });
  // Unduh data yang sedang tampil (urutan & kolom sesuai layar) sebagai CSV
  function ekspor(namaFile) {
    const teks = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
    const kol = kolom.filter((k, i) => !sembunyi.has(i));
    const baris = [['No', ...kol.map((k) => teks(k.t))],
      ...terurut(terakhir).map((r, n) => [n + 1, ...kol.map((k) => teks(k.sel(r, n)))])];
    const csv = '﻿' + baris.map((b) => b.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = namaFile;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    return baris.length - 1;
  }
  return { gambar, ekspor, sembunyikan: (set) => { sembunyi = set; gambar(terakhir); } };
}

// Toolbar gaya referensi: tombol atur kolom (kiri); Ekspor + kotak cari + tombol filter (kanan)
const barTabel = ({ idCari, placeholder, namaKolom, filterHtml = '' }) => `
  <div class="bar-tabel">
    <div class="pop-wrap">
      <button type="button" class="ik-btn kotak" id="btnKolom" title="Atur kolom" aria-label="Atur kolom">${ikon('kolom')}</button>
      <div class="pop-kolom" id="popKolom" hidden>
        <div class="pk-judul">Tampilkan kolom</div>
        ${namaKolom.map((t, i) => `<label class="cekitem"><input type="checkbox" data-kolom="${i}" checked> ${esc(t)}</label>`).join('')}
      </div>
    </div>
    <span class="spasi"></span>
    <button type="button" class="btn ghost ekspor" id="btnEkspor">${ikon('unduh')} Ekspor</button>
    <div class="cari-gabung">
      <span class="cari-ik">${ikon('search')}</span>
      <input id="${idCari}" type="search" placeholder="${esc(placeholder)}">
      <button type="button" class="filter-btn" id="btnFilter" title="Filter" aria-label="Filter">${ikon('filter')}</button>
    </div>
  </div>
  <div class="panel-filter" id="panelFilter" hidden>${filterHtml}</div>`;

function pasangBarTabel(tbl, namaFile) {
  const pop = document.getElementById('popKolom');
  const panel = document.getElementById('panelFilter');
  const btnFilter = document.getElementById('btnFilter');
  document.getElementById('btnKolom').addEventListener('click', (e) => { e.stopPropagation(); pop.hidden = !pop.hidden; });
  const luar = (e) => {
    if (!document.body.contains(pop)) { document.removeEventListener('click', luar); return; }
    if (!pop.hidden && !pop.contains(e.target)) pop.hidden = true;
  };
  document.addEventListener('click', luar);
  pop.addEventListener('change', () => {
    tbl.sembunyikan(new Set([...pop.querySelectorAll('input[data-kolom]')].filter((c) => !c.checked).map((c) => Number(c.dataset.kolom))));
  });
  btnFilter.addEventListener('click', () => { panel.hidden = !panel.hidden; btnFilter.classList.toggle('aktif', !panel.hidden); });
  document.getElementById('btnEkspor').addEventListener('click', () => {
    const n = tbl.ekspor(namaFile + '-' + hariIni() + '.csv');
    toast(n ? n + ' baris diunduh' : 'Tidak ada data untuk diekspor');
  });
}

/* ---------- Kotak pilih "kombo" untuk kolom ketik (menu melayang, tidak terpotong tabel) ---------- */
// Cara pakai: beri atribut data-kombo="nama" pada <input>, lalu isi KOMBO.nama = { daftar, teks, baris?, pilih?, bebas?, kosong? }
const KOMBO = {};
const komboState = { t: 0, input: null, def: null, hasil: [], idx: -1 };

function komboEl() {
  let m = document.getElementById('komboFloat');
  if (m) return m;
  m = document.createElement('div');
  m.id = 'komboFloat';
  m.className = 'kombo-menu kombo-float';
  m.setAttribute('role', 'listbox');
  m.hidden = true;
  m.style.cssText = 'overscroll-behavior:contain;position:fixed;right:auto;top:0;left:0;z-index:400;box-sizing:border-box';
  m.addEventListener('mousedown', (e) => {
    e.preventDefault(); // kotak ketik tetap fokus
    const it = e.target.closest('.kombo-item');
    if (it) komboPilih(Number(it.dataset.i));
  });
  m.addEventListener('mousemove', (e) => {
    const it = e.target.closest('.kombo-item');
    if (!it || Number(it.dataset.i) === komboState.idx) return;
    m.querySelectorAll('.kombo-item.aktif').forEach((x) => x.classList.remove('aktif'));
    komboState.idx = Number(it.dataset.i);
    it.classList.add('aktif');
  });
  document.body.appendChild(m);
  return m;
}
function komboTutup() {
  const m = document.getElementById('komboFloat');
  if (m) m.hidden = true;
  komboState.input = null; komboState.idx = -1; komboState.hasil = [];
}
function komboCari(def, q) {
  const kata = String(q).toLowerCase().split(/\s+/).filter(Boolean);
  const semua = def.daftar() || [];
  const cocok = kata.length ? semua.filter((x) => { const g = def.teks(x).toLowerCase(); return kata.every((k) => g.includes(k)); }) : semua;
  return cocok.slice(0, 60);
}
function komboGambar() {
  const { input, def } = komboState;
  if (!input) return;
  if (!input.isConnected) return komboTutup();
  const q = input.value;
  const m = komboEl();
  // Teks bebas yang sudah persis sama dengan satu pilihan: tidak perlu menu lagi
  if (def.bebas && q.trim() && (def.daftar() || []).some((x) => def.teks(x).toLowerCase() === q.trim().toLowerCase())) { m.hidden = true; komboState.hasil = []; return; }
  const hasil = komboCari(def, q);
  komboState.hasil = hasil;
  if (komboState.idx >= hasil.length) komboState.idx = hasil.length - 1;
  if (!hasil.length) {
    if (def.bebas) { m.hidden = true; return; }
    m.innerHTML = `<div class="kombo-kosong">${esc(def.kosong || 'Tidak ditemukan.')}</div>`;
  } else {
    m.innerHTML = `<div class="kombo-daftar">${hasil.map((x, i) =>
      `<div class="kombo-item ${i === komboState.idx ? 'aktif' : ''}" data-i="${i}" role="option">${def.baris ? def.baris(x) : esc(def.teks(x))}</div>`).join('')}</div>`;
  }
  m.hidden = false;
  komboPosisi(true);
  const aktif = m.querySelector('.kombo-item.aktif');
  if (aktif && komboState.kunci) aktif.scrollIntoView({ block: 'nearest' });
  komboState.kunci = false;
}
// Hanya memindah menu (tanpa membangun ulang isinya) supaya tetap stabil saat halaman digulir
function komboPosisi(hitungSisi) {
  const { input } = komboState;
  const m = document.getElementById('komboFloat');
  if (!input || !m || m.hidden) return;
  const r = input.getBoundingClientRect();
  if (r.bottom < 0 || r.top > window.innerHeight) { komboTutup(); return; }
  const def = komboState.def || {};
  m.style.width = Math.min(Math.max(r.width, def.lebarMin || 0), window.innerWidth - 16) + 'px';
  m.style.left = Math.max(8, Math.min(r.left, window.innerWidth - m.offsetWidth - 8)) + 'px';
  if (hitungSisi) {
    const bawah = window.innerHeight - r.bottom;
    komboState.atas = (bawah < m.offsetHeight + 12 && r.top > bawah);
  }
  m.style.top = (komboState.atas ? Math.max(8, r.top - m.offsetHeight - 6) : r.bottom + 6) + 'px';
}
function komboBuka(input) {
  const def = KOMBO[input.dataset.kombo];
  if (!def) return;
  komboState.input = input; komboState.def = def; komboState.idx = -1; komboState.t = Date.now();
  komboGambar();
}
function komboPilih(i) {
  const { input, def, hasil } = komboState;
  const x = hasil[i];
  if (!input || x === undefined) return;
  komboTutup();
  if (def.pilih) { def.pilih(input, x); return; }
  input.value = def.teks(x);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}
document.addEventListener('focusin', (e) => {
  const t = e.target;
  if (t.matches && t.matches('input[data-kombo]')) komboBuka(t);
  else if (!(t.closest && t.closest('#komboFloat'))) komboTutup();
});
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches && t.matches('input[data-kombo]') && t !== komboState.input) komboBuka(t);
});
document.addEventListener('input', (e) => {
  if (e.target === komboState.input) { komboState.idx = -1; komboGambar(); }
});
document.addEventListener('keydown', (e) => {
  if (e.target !== komboState.input) return;
  const m = document.getElementById('komboFloat');
  const terbuka = m && !m.hidden;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!terbuka) { komboGambar(); return; }
    if (!komboState.hasil.length) return;
    komboState.idx = e.key === 'ArrowDown' ? Math.min(komboState.idx + 1, komboState.hasil.length - 1) : Math.max(komboState.idx - 1, 0);
    komboState.kunci = true;
    komboGambar();
  } else if (e.key === 'Enter' && terbuka) {
    e.preventDefault();
    if (komboState.idx >= 0) komboPilih(komboState.idx);
    else if (komboState.hasil.length === 1 && !komboState.def.bebas) komboPilih(0);
    else komboTutup();
  } else if (e.key === 'Escape') {
    komboTutup();
  }
});
document.addEventListener('scroll', (e) => {
  if (!komboState.input) return;
  if (e.target && e.target.closest && e.target.closest('#komboFloat')) return;
  if (Date.now() - komboState.t < 500) { komboPosisi(false); return; }
  komboTutup();
}, true);
window.addEventListener('resize', () => komboPosisi(true));
window.addEventListener('hashchange', komboTutup);

const MERK_HP = ['Samsung', 'Oppo', 'Vivo', 'Xiaomi', 'Realme', 'iPhone', 'Infinix', 'Tecno', 'Itel', 'Advan', 'Asus', 'Huawei', 'Nokia', 'Poco', 'Lenovo'];
KOMBO.merk = { daftar: () => MERK_HP, teks: (x) => x, bebas: true };
const KONDISI_TERIMA = ['HP mati / tidak bisa dicek saat diterima', 'Menyala normal', 'Layar pecah', 'Layar tidak menampilkan gambar', 'Bekas terkena air', 'Ada lecet / baret', 'Bootloop / macet di logo', 'Tidak bisa charge'];
KOMBO.kondisi = { daftar: () => KONDISI_TERIMA, teks: (x) => x, bebas: true };
// Baris barang: nama di kiri, stok dan harga beli di kanan
const barisBarang = (b) => `<div class="kb" style="display:flex;justify-content:space-between;align-items:baseline;gap:18px"><span>${esc(b.nama)}</span><small style="white-space:nowrap" class="${Number(b.stok) <= 0 ? 'stok-rendah' : ''}">stok ${Number(b.stok)} &middot; ${rupiah(b.harga_beli)}</small></div>`;

/* ---------- Jendela kecil (modal) ---------- */
function bukaModal(judul, isiHtml, { lebar = 460 } = {}) {
  tutupModal();
  const el = document.createElement('div');
  el.className = 'modal-latar';
  el.id = 'modalAktif';
  el.innerHTML = `<div class="modal-kotak" style="max-width:${lebar}px" role="dialog" aria-modal="true">
      <div class="modal-kepala"><h3>${esc(judul)}</h3><button type="button" class="ik-btn" data-tutup aria-label="Tutup">&times;</button></div>
      <div class="modal-isi">${isiHtml}</div></div>`;
  el.addEventListener('click', (e) => { if (e.target === el || e.target.closest('[data-tutup]')) tutupModal(); });
  document.body.appendChild(el);
  return el;
}
function tutupModal() {
  const el = document.getElementById('modalAktif');
  if (el) el.remove();
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') tutupModal(); });

const modalDetail = (judul, pasangan) => bukaModal(judul, `<table class="detail-tbl">${pasangan.map(([k, v]) =>
  `<tr><td>${esc(k)}</td><td>${v === undefined || v === null || v === '' ? '-' : v}</td></tr>`).join('')}</table>
  <div class="row"><button class="btn ghost" type="button" data-tutup>Tutup</button></div>`);

// Nomor berikutnya per hari, mis. SV-20261205-003
async function nomorBerikut(tabel, kolom, awalan, tanggal) {
  const prefix = awalan + '-' + tanggal.replace(/-/g, '') + '-';
  const { data } = await db.from(tabel).select(kolom).like(kolom, prefix + '%').order(kolom, { ascending: false }).limit(1);
  const terakhir = data && data[0] ? Number(String(data[0][kolom]).slice(prefix.length)) || 0 : 0;
  return prefix + String(terakhir + 1).padStart(3, '0');
}
// Simpan baris baru dengan kode otomatis; coba lagi sekali bila kode bentrok
async function sisipDenganKode(tabel, kolom, awalan, tanggal, payload) {
  for (let coba = 0; coba < 3; coba++) {
    const kode = await nomorBerikut(tabel, kolom, awalan, tanggal);
    const r = await db.from(tabel).insert({ ...payload, [kolom]: kode }).select('id').single();
    if (!r.error) return { id: r.data.id, kode };
    if (r.error.code !== '23505') throw r.error;
  }
  throw new Error('Kode transaksi bentrok, coba simpan sekali lagi.');
}

/* ---------- Servis > Nota servis ---------- */
function nomorWa(hp) {
  const n = rapikanHp(hp);
  return n.startsWith('0') ? '62' + n.slice(1) : n;
}

/* ---------- Nota gambar (gaya invoice) + kirim WhatsApp gambar & teks ---------- */
const KOLOM_NOTA = 'id,no_servis,created_at,tanggal_masuk,tanggal_proses,tanggal_selesai,tanggal_cancel,nama_customer,no_hp,merk_hp,tipe_hp,imei,kerusakan,ket_kerusakan,kelengkapan,biaya,garansi,teknisi,kondisi_terima';
async function ambilServisNota(id) {
  let q = await db.from('servis').select(KOLOM_NOTA).eq('id', id).maybeSingle();
  if (q.error && /kondisi_terima/.test(q.error.message || '')) {
    q = await db.from('servis').select(KOLOM_NOTA.replace(',kondisi_terima', '')).eq('id', id).maybeSingle();
  }
  if (q.error) throw q.error;
  return q.data;
}
const LABEL_STATUS_NOTA = { tunggu: 'Antre', proses: 'Proses', selesai: 'Selesai', batal: 'Batal' };
function waktuNota(r) {
  const [y, m, d] = String(r.tanggal_masuk).split('-');
  let teks = `${d}/${m}/${y}`;
  if (r.created_at) {
    const c = new Date(r.created_at);
    const lokal = `${c.getFullYear()}-${pad2(c.getMonth() + 1)}-${pad2(c.getDate())}`;
    const tebakan = c.getHours() === 12 && c.getMinutes() === 0; // data impor lama: jam tidak diketahui
    if (lokal === r.tanggal_masuk && !tebakan) teks += ` ${pad2(c.getHours())}:${pad2(c.getMinutes())}`;
  }
  return teks;
}
function muatGambar(src) {
  return new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
}
async function gambarNota(r, tanpaLogo) {
  const S = 2, W = 1200, P = 64;
  const toko = namaToko(), pn = PENGATURAN.nota;
  const FONT = 'Arial, Helvetica, "Liberation Sans", sans-serif';
  const logo = tanpaLogo ? null : await muatGambar('logo-lengkap.png');
  const ukur = document.createElement('canvas').getContext('2d');
  const bungkus = (teks, lebar, font) => {
    ukur.font = font; const baris = [];
    String(teks).split('\n').forEach((para) => {
      let cur = '';
      para.split(/\s+/).forEach((w) => {
        const coba = cur ? cur + ' ' + w : w;
        if (ukur.measureText(coba).width > lebar && cur) { baris.push(cur); cur = w; } else cur = coba;
      });
      baris.push(cur);
    });
    return baris;
  };
  const status = LABEL_STATUS_NOTA[statusServis(r).kelas] || '-';
  const kiri = [['Pelanggan', r.nama_customer], ['No. HP', r.no_hp || '-'], ['Teknisi', r.teknisi || '-']];
  const kanan = [['Perangkat', namaHp(r) || '-'], ['Kelengkapan', r.kelengkapan || '-'], ['IMEI', r.imei || '-']];
  const ket = String(r.kerusakan || '-');
  const kondisi = String(r.kondisi_terima || '').trim();
  const lebarIsi = W - 2 * P - 44;
  const barisKet = bungkus(ket, lebarIsi, `22px ${FONT}`);
  const barisKondisi = kondisi ? bungkus(kondisi, lebarIsi, `22px ${FONT}`) : [];
  const barisKaki = bungkus(catatanKaki(), W - 2 * P, `20px ${FONT}`);
  const barisGaransi = r.garansi ? bungkus('Garansi: ' + r.garansi, W - 2 * P - 560, `20px ${FONT}`) : [];
  const logoH = 70, logoW = logo ? Math.round(logo.width * logoH / logo.height) : 0;
  const alamat = [pn.alamat, pn.telepon ? 'WhatsApp: ' + pn.telepon : ''].filter(Boolean);
  const alamatBaris = alamat.flatMap((t) => bungkus(t, 560, `21px ${FONT}`));

  // tinggi total
  const tHeader = Math.max(70 + 14 + alamatBaris.length * 28, 150);
  const tInfo = 30 + kiri.length * 44 + 14;
  const tBlok = (n) => 28 + 30 + n * 30 + 22;
  const tinggi = P - 20 + tHeader + 24 + tInfo + 26 + tBlok(barisKet.length) + (kondisi ? 22 + tBlok(barisKondisi.length) : 0) + 30 + 56 + 60 + 28 +
    Math.max(barisGaransi.length * 28, 0) + 130 + 30 + barisKaki.length * 28 + 50;

  const c = document.createElement('canvas');
  c.width = W * S; c.height = tinggi * S;
  const g = c.getContext('2d'); g.scale(S, S);
  g.fillStyle = '#fff'; g.fillRect(0, 0, W, tinggi);
  g.textBaseline = 'alphabetic';
  const teks = (t, x, y, font, warna, align) => { g.font = font; g.fillStyle = warna || '#334155'; g.textAlign = align || 'left'; g.fillText(t, x, y); };
  const kotak = (x, y, w, h, isi, garis, rad) => {
    g.beginPath();
    if (rad) g.roundRect(x, y, w, h, rad); else g.rect(x, y, w, h);
    if (isi) { g.fillStyle = isi; g.fill(); }
    if (garis) { g.strokeStyle = garis; g.lineWidth = 2; g.stroke(); }
  };

  let y = P - 20;
  // kepala: logo/nama toko di kiri, INVOICE di kanan
  if (logo) g.drawImage(logo, P, y, logoW, logoH);
  else teks(toko.toUpperCase(), P, y + 50, `bold 44px ${FONT}`, '#0f172a');
  alamatBaris.forEach((t, i) => teks(t, P, y + logoH + 34 + i * 28, `21px ${FONT}`, '#475569'));
  teks('INVOICE', W - P, y + 48, `bold 46px ${FONT}`, '#0f172a', 'right');
  [['No. Nota:', r.no_servis || '-'], ['Tanggal:', waktuNota(r)], ['Status:', status]].forEach(([k, v], i) => {
    const yy = y + 86 + i * 30;
    teks(k, W - P - 250, yy, `21px ${FONT}`, '#475569', 'right');
    teks(v, W - P, yy, `bold 21px ${FONT}`, '#334155', 'right');
  });
  y += tHeader + 6;
  g.fillStyle = '#0f172a'; g.fillRect(P, y, W - 2 * P, 4);
  y += 28;

  // kotak data customer
  kotak(P, y, W - 2 * P, tInfo, '#f8fafc', '#cbd5e1', 12);
  kiri.forEach(([k, v], i) => {
    const yy = y + 46 + i * 44;
    teks(k, P + 28, yy, `bold 22px ${FONT}`, '#334155');
    teks(': ' + String(v), P + 190, yy, `22px ${FONT}`, '#334155');
  });
  const xk = P + 620;
  kanan.forEach(([k, v], i) => {
    const yy = y + 46 + i * 44;
    teks(k, xk, yy, `bold 22px ${FONT}`, '#334155');
    const lebarNilai = W - P - 24 - (xk + 160);
    const pot = bungkus(': ' + String(v), lebarNilai, `22px ${FONT}`)[0];
    teks(pot, xk + 160, yy, `22px ${FONT}`, '#334155');
  });
  y += tInfo + 26;

  const blok = (judul, baris) => {
    const h = tBlok(baris.length);
    kotak(P, y, W - 2 * P, h, '#f8fafc');
    g.fillStyle = '#0f172a'; g.fillRect(P, y, 6, h);
    teks(judul, P + 28, y + 42, `bold 22px ${FONT}`, '#334155');
    baris.forEach((t, i) => teks(t, P + 28, y + 76 + i * 30, `22px ${FONT}`, '#334155'));
    y += h;
  };
  blok('DESKRIPSI / KELUHAN:', barisKet);
  if (kondisi) { y += 22; blok('KONDISI SAAT DITERIMA:', barisKondisi); }
  y += 30;

  // tabel
  const xHarga = W - P - 340, xQty = W - P - 230, xTotal = W - P - 14;
  kotak(P, y, W - 2 * P, 56, '#f1f5f9');
  g.fillStyle = '#cbd5e1'; g.fillRect(P, y, W - 2 * P, 2);
  teks('DESKRIPSI', P + 14, y + 36, `bold 21px ${FONT}`, '#0f172a');
  teks('HARGA', xHarga, y + 36, `bold 21px ${FONT}`, '#0f172a', 'right');
  teks('QTY', xQty, y + 36, `bold 21px ${FONT}`, '#0f172a', 'center');
  teks('TOTAL', xTotal, y + 36, `bold 21px ${FONT}`, '#0f172a', 'right');
  g.fillStyle = '#0f172a'; g.fillRect(P, y + 56, W - 2 * P, 4);
  y += 60;
  teks('Biaya Jasa Perbaikan', P + 14, y + 38, `22px ${FONT}`, '#334155');
  teks(rupiah(r.biaya), xHarga, y + 38, `22px ${FONT}`, '#334155', 'right');
  teks('1', xQty, y + 38, `22px ${FONT}`, '#334155', 'center');
  teks(rupiah(r.biaya), xTotal, y + 38, `22px ${FONT}`, '#334155', 'right');
  g.fillStyle = '#e2e8f0'; g.fillRect(P, y + 62, W - 2 * P, 2);
  y += 28 + 40;

  // ringkasan kanan, garansi kiri
  const xr = W - P - 520;
  barisGaransi.forEach((t, i) => teks(t, P + 14, y + 26 + i * 28, `20px ${FONT}`, '#475569'));
  teks('Subtotal', xr + 16, y + 26, `22px ${FONT}`, '#334155');
  teks(rupiah(r.biaya), W - P - 16, y + 26, `22px ${FONT}`, '#334155', 'right');
  g.fillStyle = '#0f172a'; g.fillRect(xr, y + 44, 520, 3);
  kotak(xr, y + 47, 520, 62, '#f8fafc');
  teks('Total Biaya', xr + 16, y + 90, `bold 30px ${FONT}`, '#0f172a');
  teks(rupiah(r.biaya), W - P - 16, y + 90, `bold 30px ${FONT}`, '#0f172a', 'right');
  g.fillStyle = '#0f172a'; g.fillRect(xr, y + 109, 520, 4);
  y += 130 + 30;

  g.fillStyle = '#e2e8f0'; g.fillRect(P, y, W - 2 * P, 2);
  barisKaki.forEach((t, i) => teks(t, W / 2, y + 44 + i * 28, `20px ${FONT}`, '#64748b', 'center'));
  return c;
}
const canvasKeBlob = (c) => new Promise((ok, gagal) => { try { c.toBlob((b) => (b ? ok(b) : gagal(new Error('Gambar kosong'))), 'image/png'); } catch (e) { gagal(e); } });
// Buat PNG nota; bila logo membuat kanvas "tercemar" (mis. dibuka dari file lokal), ulangi tanpa logo
async function buatBlobNota(r) {
  try { return await canvasKeBlob(await gambarNota(r)); } catch (e) { return canvasKeBlob(await gambarNota(r, true)); }
}
const namaBerkasNota = (r) => `Nota_${r.no_servis || r.id}.png`;

function teksWaNota(r) {
  if (statusServis(r).kelas === 'selesai') return pesanWaSelesai(r);
  return `Halo ${r.nama_customer}, berikut nota servis ${namaHp(r)} (${r.no_servis || '-'}) dari ${namaToko()}. Terima kasih.`;
}

// Jendela "Kirim WhatsApp": gambar nota + teks pesan
async function kirimWaNota(idAtauServis) {
  const kotakModal = bukaModal('Kirim nota via WhatsApp', '<div class="muted">Menyiapkan nota...</div>', { lebar: 520 });
  let r, blob, url;
  try {
    r = typeof idAtauServis === 'object' ? idAtauServis : await ambilServisNota(idAtauServis);
    if (!r) throw new Error('Data servis tidak ditemukan.');
    if (!r.created_at || !('teknisi' in r) || !('kelengkapan' in r)) r = await ambilServisNota(r.id);
    blob = await buatBlobNota(r);
    url = URL.createObjectURL(blob);
  } catch (e) { kotakModal.querySelector('.modal-isi').textContent = 'Gagal menyiapkan nota: ' + pesanError(e); return; }
  const teks = teksWaNota(r);
  const berkas = new File([blob], namaBerkasNota(r), { type: 'image/png' });
  const bisaBagi = !!(navigator.canShare && navigator.canShare({ files: [berkas] }));
  const nomor = nomorWa(r.no_hp);
  const adaNomor = nomor.length >= 9;
  kotakModal.querySelector('.modal-isi').innerHTML = `
    <img src="${url}" alt="Nota" style="width:100%;border:1px solid var(--line);border-radius:10px;background:#fff">
    <div class="pratinjau-wa" style="margin:10px 0">${esc(teks)}</div>
    <div id="infoWa" class="muted kecil" style="margin-bottom:8px">Gambar nota dan teks di atas dikirim ke ${esc(r.nama_customer)}${adaNomor ? ' (' + esc(r.no_hp) + ')' : ''}.</div>
    <div class="col-aksi" style="display:grid;gap:8px">
      ${bisaBagi ? `<button class="btn" id="waBagi" style="background:#16a34a">Bagikan gambar + teks ke WhatsApp</button>` : ''}
      ${adaNomor ? `<button class="btn ${bisaBagi ? 'ghost' : ''}" id="waChat" ${bisaBagi ? '' : 'style="background:#16a34a"'}>Buka chat WhatsApp + salin gambar</button>` : ''}
      <button class="btn ghost" id="waUnduh">Unduh gambar</button>
    </div>`;
  const info = (t) => { kotakModal.querySelector('#infoWa').textContent = t; };
  const unduh = () => { const a = document.createElement('a'); a.href = url; a.download = namaBerkasNota(r); document.body.appendChild(a); a.click(); a.remove(); };
  kotakModal.querySelector('#waUnduh').addEventListener('click', unduh);
  const bagi = kotakModal.querySelector('#waBagi');
  if (bagi) bagi.addEventListener('click', async () => {
    try { await navigator.share({ files: [berkas], text: teks }); info('Terkirim ke menu bagikan. Pilih WhatsApp lalu kontak ' + r.nama_customer + (adaNomor ? ' (' + r.no_hp + ').' : '.')); }
    catch (e) { if (e && e.name !== 'AbortError') info('Gagal membagikan: ' + (e.message || e)); }
  });
  const chat = kotakModal.querySelector('#waChat');
  if (chat) chat.addEventListener('click', async () => {
    let tersalin = false;
    try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); tersalin = true; } catch (e) { /* tidak didukung */ }
    window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(teks)}`, '_blank', 'noopener');
    if (tersalin) info('Gambar nota sudah disalin. Di chat WhatsApp, tempel gambar (tekan lama lalu Tempel, atau Ctrl+V), lalu kirim.');
    else { unduh(); info('Browser tidak bisa menyalin gambar, jadi gambar diunduh. Lampirkan gambar itu di chat WhatsApp.'); }
  });
}

async function viewNotaServis(id) {
  if (!id) return viewPilihNota();

  content.innerHTML = `
    <h1 class="noprint">Servis</h1>
    ${subTabs('nota')}
    <div id="notaBox" class="muted">Memuat...</div>`;
  const box = document.getElementById('notaBox');

  let r, blob;
  try {
    r = await ambilServisNota(id);
    if (!r) { box.textContent = 'Data servis tidak ditemukan.'; return; }
    blob = await buatBlobNota(r);
  } catch (error) { return tampilkanError(box, error); }
  const url = URL.createObjectURL(blob);
  box.className = '';
  box.innerHTML = `
    <style>${gayaCetakNota()}</style>
    <p class="noprint"><a href="#/servis/nota">&larr; Pilih servis lain</a></p>
    <div class="nota-gambar"><img id="notaImg" src="${url}" alt="Nota servis ${esc(r.no_servis || '')}"></div>
    <div class="row noprint" style="margin-top:12px">
      <button class="btn" id="btnCetak">🖨️ Cetak</button>
      <button class="btn" id="btnWa" style="background:#16a34a">Kirim via WhatsApp</button>
      <button class="btn ghost" id="btnUnduh">Unduh gambar</button>
    </div>
    <p class="muted noprint" style="margin-top:10px">PIN dan pola kunci HP tidak dicantumkan di nota. Nama toko, telepon, dan catatan kaki diatur di Pengaturan &gt; Nota.</p>`;

  document.getElementById('btnCetak').addEventListener('click', () => window.print());
  document.getElementById('btnWa').addEventListener('click', () => kirimWaNota(r));
  document.getElementById('btnUnduh').addEventListener('click', () => {
    const a = document.createElement('a'); a.href = url; a.download = namaBerkasNota(r); document.body.appendChild(a); a.click(); a.remove();
  });
}

async function viewPilihNota() {
  content.innerHTML = `
    <h1 class="judul-halaman noprint">Nota Servis</h1>
    ${subTabs('nota')}
    <div class="card">
      ${kotakCari('cariNota', 'Cari kode, nama, telepon, atau tipe HP')}
      <div id="listNota" style="margin-top:14px" class="muted">Memuat...</div>
    </div>`;

  const box = document.getElementById('listNota');
  let rows = [];
  const tbl = tabelRef(box, {
    urutAwal: 1, arahAwal: 'desc',
    kolom: [
      { t: 'Kode', sort: (r) => r.no_servis || '', sel: (r) => r.no_servis ? `<a class="kode" href="#/servis/nota/${esc(r.id)}">${esc(r.no_servis)}</a>` : '<span class="muted">-</span>' },
      { t: 'Tanggal', sort: (r) => r.tanggal_masuk, sel: (r) => tglIndo(r.tanggal_masuk) },
      { t: 'Customer', sort: (r) => String(r.nama_customer).toLowerCase(), sel: (r) => `${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span>` },
      { t: 'HP', sel: (r) => esc(namaHp(r)) },
      { t: 'Biaya', num: true, sort: (r) => Number(r.biaya), sel: (r) => rupiah(r.biaya) }
    ],
    aksi: (r) => aksiIkon(r.id, ['lihat']),
    kosong: '<p class="muted">Tidak ada servis yang cocok.</p>',
    catatan: 'Klik ikon mata untuk membuka nota, lalu cetak atau kirim lewat WhatsApp.'
  });
  const tampil = () => {
    const kata = document.getElementById('cariNota').value.trim().toLowerCase();
    tbl.gambar(rows.filter((r) => !kata ||
      [r.no_servis, r.nama_customer, r.no_hp, r.merk_hp, r.tipe_hp].some((v) => String(v || '').toLowerCase().includes(kata))));
  };
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lihat]');
    if (b) location.hash = '#/servis/nota/' + b.dataset.lihat;
  });

  const { data, error } = await db.from('servis')
    .select('id,no_servis,tanggal_masuk,nama_customer,no_hp,merk_hp,tipe_hp,biaya')
    .order('tanggal_masuk', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) return tampilkanError(box, error);
  rows = data || [];
  tampil();
  document.getElementById('cariNota').addEventListener('input', tampil);
}

/* ---------- Servis > Daftar transaksi ---------- */
async function viewServisDaftar() {
  content.innerHTML = `
    <h1 class="judul-halaman">Daftar Transaksi Servis</h1>
    ${subTabs('daftar')}
    <div class="card">
      ${kotakCari('cari', 'Cari kode, nama, telepon, atau tipe HP')}
      <div id="daftar" style="margin-top:14px" class="muted">Memuat...</div>
    </div>`;
  const box = document.getElementById('daftar');
  let rowsDaftar = [];
  const tbl = tabelRef(box, {
    urutAwal: 1, arahAwal: 'desc',
    kolom: [
      { t: 'Kode', sort: (r) => r.no_servis || '', sel: (r) => r.no_servis ? `<a class="kode" href="#/servis/nota/${esc(r.id)}">${esc(r.no_servis)}</a>` : '<span class="muted">-</span>' },
      { t: 'Tanggal', sort: (r) => r.tanggal_masuk, sel: (r) => tglIndo(r.tanggal_masuk) },
      { t: 'Customer', sort: (r) => String(r.nama_customer).toLowerCase(), sel: (r) => `${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span>` },
      { t: 'HP & kerusakan', sel: (r) => `${esc(namaHp(r))}<br><span class="muted">${esc(r.kerusakan)}</span>${Array.isArray(r.sparepart) && r.sparepart.length ? `<br><span class="muted">Sparepart: ${esc(r.sparepart.map((s) => `${s.nama} x${s.qty}`).join(', '))}</span>` : ''}${r.kelengkapan ? `<br><span class="muted">Kelengkapan: ${esc(r.kelengkapan)}</span>` : ''}` },
      { t: 'Kunci', sel: (r) => kunciHtml(r) },
      { t: 'Status', sort: (r) => statusServis(r).teks, sel: (r) => stDot(statusServis(r)) },
      { t: 'Biaya', num: true, sort: (r) => Number(r.biaya), sel: (r) => rupiah(r.biaya) },
      { t: 'Profit', num: true, sort: (r) => Number(r.profit), sel: (r) => `${rupiah(r.profit)}${r.teknisi ? `<br><span class="muted">${esc(r.teknisi)}: ${rupiah(r.bagian_teknisi)}</span>` : ''}` }
    ],
    aksi: (r) => aksiIkon(r.id),
    kosong: '<p class="muted">Tidak ada transaksi servis.</p>',
    catatan: 'Menampilkan maksimal 100 transaksi terbaru.'
  });

  async function muatDaftar() {
    const kata = document.getElementById('cari').value.trim().replace(/[,()%*]/g, ' ').trim();
    let q = db.from('servis')
      .select('id,no_servis,tanggal_masuk,tanggal_proses,tanggal_selesai,nama_customer,no_hp,merk_hp,tipe_hp,imei,kerusakan,kelengkapan,jenis_kunci,password_pola,biaya,garansi,customer_id,sparepart,hpp,ongkir,profit,teknisi,persen_teknisi,bagian_teknisi,tanggal_cancel,kondisi_terima')
      .order('tanggal_masuk', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(100);
    if (kata) q = q.or(`no_servis.ilike.%${kata}%,nama_customer.ilike.%${kata}%,no_hp.ilike.%${kata}%,merk_hp.ilike.%${kata}%,tipe_hp.ilike.%${kata}%`);
    const { data, error } = await q;
    if (error) return tampilkanError(box, error);
    rowsDaftar = data || [];
    tbl.gambar(rowsDaftar);
  }

  box.addEventListener('click', async (e) => {
    const lihat = e.target.closest('[data-lihat]');
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    if (lihat) { location.hash = '#/servis/nota/' + lihat.dataset.lihat; return; }
    if (ubah) { location.hash = '#/servis/ubah/' + ubah.dataset.ubah; return; }
    if (hapus) {
      const r = rowsDaftar.find((x) => x.id === hapus.dataset.hapus);
      if (!r || !confirm(`Hapus transaksi servis ${r.no_servis || ''} ${r.nama_customer} (${namaHp(r)})?`)) return;
      try {
        await sinkronMutasi('servis', r.id, []);   // stok sparepart dikembalikan
        const { error } = await db.from('servis').delete().eq('id', r.id);
        if (error) throw error;
      } catch (er) {
        return toast('Gagal menghapus: ' + pesanError(er));
      }
      toast('Transaksi dihapus, stok sparepart dikembalikan');
      muatDaftar();
    }
  });

  let timer;
  document.getElementById('cari').addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(muatDaftar, 300);
  });
  muatDaftar();
}

async function viewServis(idUbah) {
  content.innerHTML = `
    <h1 class="judul-halaman" id="judulForm">Catat Transaksi Servis</h1>
    ${subTabs(idUbah ? 'daftar' : 'catat')}
    <form id="formServis" class="ref" autocomplete="off">

      <div class="card">
        <div class="tabs" role="tablist">
          <button type="button" class="tab aktif" data-tab="umum" role="tab">Umum</button>
          <button type="button" class="tab" data-tab="kunci" role="tab">PIN / Pola</button>
        </div>

        <div class="tabpane" data-pane="umum">
          <div class="info-biru"><span>Pilih customer lebih dulu. Ketik nomor atau nama; bila belum ada, tambahkan customer baru.</span>
            <button class="btn green small" type="button" id="btnCustBaru">+ Customer baru</button></div>

          <div id="boxCustBaru" class="custbaru" hidden>
            <div class="grid4">
              <label>Nama customer<input id="cbNama"></label>
              <label>Kontak (WhatsApp)<input id="cbHp" type="tel" inputmode="tel" placeholder="08xxxxxxxxxx"></label>
              <label class="span2">Alamat<input id="cbAlamat"></label>
            </div>
            <div class="error" id="cbError" hidden></div>
            <div class="row">
              <button class="btn small" type="button" id="cbSimpan">Simpan customer</button>
              <button class="btn ghost small" type="button" id="cbBatal">Batal</button>
            </div>
          </div>

          <div class="grid4">
            <label class="span2 kombo"><span>Nama konsumen <span class="wajib">*</span></span>
              <div class="kombo-input">
                <input id="custPilih" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="menuCust" placeholder="Ketik nomor atau nama customer">
                <span class="kombo-ik">${ikon('search')}</span>
              </div>
              <div class="kombo-menu" id="menuCust" role="listbox" hidden></div></label>
            <label>Alamat<input id="custAlamat" readonly></label>
            <label>Kontak (WhatsApp)<input id="custHp" readonly></label>
            <label>Tanggal masuk<input type="date" name="tanggal_masuk" required></label>
            <label>Merk HP<input name="merk_hp" data-kombo="merk" autocomplete="off" required placeholder="contoh: Samsung"></label>
            <label>Tipe HP<input name="tipe_hp" required placeholder="contoh: A12"></label>
            <label>IMEI HP<input name="imei" inputmode="numeric" placeholder="15 digit"></label>
          </div>
          <div id="riwayat"></div>

          <div class="grid4" style="margin-top:6px">
            <div class="full">
              <span class="lbl-teks">Kerusakan <span class="muted">(boleh pilih lebih dari satu)</span></span>
              <div class="cekgrid">
                ${JENIS_KERUSAKAN.map((j, i) => `<label class="cekitem"><input type="checkbox" name="jenis_kerusakan" value="${j}"> ${i + 1}. ${j}</label>`).join('')}
              </div>
            </div>
            <label class="full">Keterangan kerusakan <span class="muted">(opsional; wajib diisi bila memilih Lainnya)</span><textarea name="ket_kerusakan" rows="2" placeholder="contoh: LCD pecah, touchscreen tidak respons"></textarea></label>
            <div class="full">
              <div class="lbl">Kelengkapan yang diserahkan</div>
              <div class="cek">
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Simcard"> Simcard</label>
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Case"> Case</label>
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Charger"> Charger</label>
              </div>
              <input name="kelengkapan_lain" placeholder="Lainnya, contoh: memory card, kabel data">
            </div>
            <label class="full">Kondisi saat diterima <span class="muted">(opsional, tampil di nota)</span>
              <input name="kondisi_terima" data-kombo="kondisi" autocomplete="off" placeholder="contoh: HP mati / tidak bisa dicek saat diterima">
            </label>
          </div>
        </div>

        <div class="tabpane" data-pane="kunci" hidden>
          <div class="cek">
            <label class="cekitem"><input type="radio" name="jenis_kunci" value="pin" checked> PIN / password</label>
            <label class="cekitem"><input type="radio" name="jenis_kunci" value="pola"> Pola</label>
          </div>
          <div id="boxPin"><input name="pin" placeholder="contoh: 1234"></div>
          <div id="boxPola" hidden>
            <div class="muted">Hubungkan minimal 4 titik untuk membuat pola</div>
            <div id="polaArea"></div>
            <div class="pola-info">
              <div>Titik terhubung: <b id="polaJumlah">0</b><br>Pola: <b id="polaUrut" class="mono">-</b></div>
              <button class="btn ghost" type="button" id="polaReset">Reset</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="blok-judul">
          <h3 style="margin:0">Sparepart yang dipakai <span class="muted" style="font-weight:400">(stok berkurang otomatis)</span></h3>
        </div>
        <div id="boxSpare"></div>
        <div class="row"><button class="btn ghost small outline" type="button" id="btnTambahSpare">+ Tambah sparepart</button></div>
        <p class="hint muted" id="infoSpare" style="margin:6px 0 0"></p>

        <div class="bawah">
          <div class="kiri">
            <label>Garansi<input name="garansi" placeholder="contoh: 30 hari"></label>
            <label>Teknisi<select name="teknisi"></select></label>
            <p class="hint muted" style="margin:0">HPP terisi otomatis dari harga beli sparepart. Boleh diubah manual; <a href="#" id="hppOtomatis">pakai hitungan otomatis lagi</a>. Ongkir dianggap biaya yang ditanggung toko. Biaya boleh diisi nanti lewat Ubah.</p>
          </div>
          <div class="kanan total-panel">
            <div class="tp-baris"><span>Biaya servis (Rp)</span><input type="number" name="biaya" min="0" step="500" inputmode="numeric" value="0"></div>
            <div class="tp-baris"><span>HPP servis (Rp)</span><input type="number" name="hpp" min="0" step="500" inputmode="numeric" value="0"></div>
            <div class="tp-baris"><span>Ongkir servis (Rp)</span><input type="number" name="ongkir" min="0" step="500" inputmode="numeric" value="0"></div>
            <div class="tp-baris"><span>Profit</span><div class="ro"><b id="rgProfit">Rp 0</b></div></div>
            <div class="tp-baris"><span id="rgPersenLabel">Bagian teknisi</span><div class="ro"><b id="rgBagian">Rp 0</b></div></div>
            <div class="tp-baris tp-total"><span>Laba toko</span><div class="ro"><b id="rgLaba">Rp 0</b></div></div>
          </div>
        </div>
      </div>

      <div class="error" id="formError" hidden></div>
      <div class="aksi-tengah">
        <button class="btn ghost" type="button" id="btnBatal">Batal</button>
        <button class="btn" type="submit" id="btnSimpan">Simpan</button>
      </div>
    </form>
    `;

  const form = document.getElementById('formServis');
  const boxRiwayat = document.getElementById('riwayat');
  const formError = document.getElementById('formError');
  const inPilih = document.getElementById('custPilih');
  const boxCustBaru = document.getElementById('boxCustBaru');
  const cbError = document.getElementById('cbError');
  let editId = null;
  let editRow = null;
  let customers = [];
  let custTerpilih = null;
  let spare = [];          // [{ barang_id, qty, harga_beli }]
  let barangServis = [];
  let teknisiList = [];
  let hppManual = false;

  /* ----- Sparepart, HPP, profit ----- */
  const hppOtomatis = () => spare.reduce((t, s) => t + (s.barang_id ? Number(s.qty || 0) * Number(s.harga_beli || 0) : 0), 0);
  const persenTerpilih = () => {
    const t = teknisiList.find((x) => x.nama === form.teknisi.value);
    return t ? Number(t.persen) : 0;
  };
  function hitungProfit() {
    if (!hppManual) form.hpp.value = hppOtomatis();
    const profit = Number(form.biaya.value || 0) - Number(form.hpp.value || 0) - Number(form.ongkir.value || 0);
    const persen = persenTerpilih();
    const bagian = Math.round(Math.max(0, profit) * persen / 100);
    document.getElementById('rgProfit').textContent = rupiah(profit);
    document.getElementById('rgPersenLabel').textContent = `Bagian teknisi (${persen}%)`;
    document.getElementById('rgBagian').textContent = rupiah(bagian);
    document.getElementById('rgLaba').textContent = rupiah(profit - bagian);
    return { profit, persen, bagian };
  }
  function opsiTeknisi(pilih, snapNama, snapPersen) {
    const daftar = [...teknisiList];
    if (snapNama && !daftar.some((x) => x.nama === snapNama)) daftar.push({ nama: snapNama, persen: snapPersen });
    form.teknisi.innerHTML = '<option value="">Tanpa teknisi (0%)</option>' +
      daftar.map((x) => `<option value="${esc(x.nama)}">${esc(x.nama)} (${Number(x.persen)}%)</option>`).join('');
    form.teknisi.value = pilih || '';
  }
  const opsiSpare = () => {
    const dipakai = new Set(spare.map((s) => s.barang_id));
    return barangServis.filter((b) => b.aktif || dipakai.has(b.id));
  };
  KOMBO.spare = {
    daftar: opsiSpare, teks: (b) => b.nama, baris: barisBarang, lebarMin: 300,
    kosong: 'Barang tidak ditemukan di stok. Tambahkan lewat menu Pembelian.',
    pilih: (input, b) => {
      const tr = input.closest('tr[data-i]');
      if (!tr) return;
      const i = Number(tr.dataset.i);
      spare[i].barang_id = b.id;
      spare[i].harga_beli = Number(b.harga_beli);
      gambarSpare();
      const q = document.querySelector(`#boxSpare tr[data-i="${i}"] input[data-f="qty"]`);
      if (q) { q.focus(); q.select(); }
    }
  };
  function gambarSpare() {
    const boxS = document.getElementById('boxSpare');
    const opsi = opsiSpare();
    boxS.innerHTML = spare.length ? `<div class="tablewrap"><table class="tbl-item">
      <thead><tr><th>Barang</th><th>Qty</th><th class="num">Harga beli</th><th></th></tr></thead>
      <tbody>${spare.map((s, i) => `<tr data-i="${i}">
        <td><input data-f="barang_nama" data-kombo="spare" autocomplete="off" placeholder="Cari atau pilih barang" value="${esc((opsi.find((b) => b.id === s.barang_id) || {}).nama || '')}"></td>
        <td><input data-f="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(s.qty)}"></td>
        <td class="num">${rupiah(s.harga_beli || 0)}</td>
        <td><button type="button" class="btn danger small" data-hapus-spare="${i}" title="Hapus baris">✕</button></td></tr>`).join('')}
      </tbody></table></div>` : '<p class="muted" style="margin:0">Belum ada sparepart. Klik "+ Tambah sparepart" bila servis memakai barang dari stok.</p>';
    document.getElementById('infoSpare').textContent = barangServis.length ? '' : 'Belum ada barang di stok. Isi dulu lewat menu Pembelian atau Stok > Daftar barang.';
    hitungProfit();
  }
  document.getElementById('btnTambahSpare').addEventListener('click', () => {
    spare.push({ barang_id: '', qty: 1, harga_beli: 0 });
    gambarSpare();
  });
  document.getElementById('boxSpare').addEventListener('input', (e) => {
    const tr = e.target.closest('tr[data-i]');
    if (!tr) return;
    const s = spare[Number(tr.dataset.i)];
    if (e.target.dataset.f === 'barang_nama') {
      // Mengetik ulang membatalkan pilihan barang sebelumnya sampai dipilih lagi dari daftar
      s.barang_id = ''; s.harga_beli = 0;
      tr.querySelector('td.num').textContent = rupiah(0);
      hitungProfit();
      return;
    }
    if (e.target.dataset.f !== 'qty') return;
    s.qty = e.target.value;
    hitungProfit();
  });
  document.getElementById('boxSpare').addEventListener('click', (e) => {
    const b = e.target.closest('[data-hapus-spare]');
    if (!b) return;
    spare.splice(Number(b.dataset.hapusSpare), 1);
    gambarSpare();
  });
  form.hpp.addEventListener('input', () => { hppManual = true; hitungProfit(); });
  form.biaya.addEventListener('input', hitungProfit);
  form.ongkir.addEventListener('input', hitungProfit);
  form.teknisi.addEventListener('change', hitungProfit);
  document.getElementById('hppOtomatis').addEventListener('click', (e) => {
    e.preventDefault();
    hppManual = false;
    hitungProfit();
  });
  async function muatStokDanTeknisi() {
    try { barangServis = await muatBarang(false); } catch (er) { barangServis = []; }
    const tk = await db.from('persentase_teknisi').select('nama,persen').order('nama');
    teknisiList = tk.error ? [] : (tk.data || []);
    opsiTeknisi(form.teknisi.value);
    gambarSpare();
  }

  /* ----- Kelengkapan ----- */
  const kotakKelengkapan = () => [...form.querySelectorAll('input[name="kelengkapan"]')];
  const ambilKelengkapan = () => {
    const pilih = kotakKelengkapan().filter((i) => i.checked).map((i) => i.value);
    const lain = form.kelengkapan_lain.value.trim();
    return [...pilih, ...(lain ? [lain] : [])].join(', ') || null;
  };
  const isiKelengkapan = (teks) => {
    kotakKelengkapan().forEach((i) => { i.checked = false; });
    const lain = [];
    String(teks || '').split(',').map((x) => x.trim()).filter(Boolean).forEach((b) => {
      const cb = kotakKelengkapan().find((i) => i.value.toLowerCase() === b.toLowerCase());
      if (cb) cb.checked = true; else lain.push(b);
    });
    form.kelengkapan_lain.value = lain.join(', ');
  };

  /* ----- PIN atau pola ----- */
  const pola = buatPola(document.getElementById('polaArea'), (u) => {
    document.getElementById('polaJumlah').textContent = u.length;
    document.getElementById('polaUrut').textContent = u.length ? u.join('-') : '-';
  });
  const tampilKunci = () => {
    const modePola = form.jenis_kunci.value === 'pola';
    document.getElementById('boxPin').hidden = modePola;
    document.getElementById('boxPola').hidden = !modePola;
  };
  form.querySelectorAll('input[name="jenis_kunci"]').forEach((r) => r.addEventListener('change', tampilKunci));
  document.getElementById('polaReset').addEventListener('click', () => pola.reset());

  const labelCust = (c) => `${c.nama} - ${c.no_hp}`;

  /* ----- Customer ----- */
  function isiInfo(c) {
    custTerpilih = c || null;
    document.getElementById('custAlamat').value = c ? (c.alamat || '') : '';
    document.getElementById('custHp').value = c ? c.no_hp : '';
    cekRiwayat();
  }

  function pilihCustomer(c) {
    inPilih.value = c ? labelCust(c) : '';
    isiInfo(c);
  }

  async function muatCustomer(pilihId) {
    const { data, error } = await db.from('customers').select('id,nama,no_hp,alamat').order('nama');
    if (error) {
      formError.textContent = 'Gagal memuat daftar customer: ' + pesanError(error);
      formError.hidden = false;
      return;
    }
    customers = data || [];
    if (pilihId) pilihCustomer(customers.find((c) => c.id === pilihId) || null);
  }

  /* ----- Kotak pilih customer: cari + "Tambah Baru" + daftar nomor - nama ----- */
  const menuCust = document.getElementById('menuCust');
  let aktifIdx = -1;
  let hasil = [];
  const angka = (t) => String(t).replace(/\D/g, '');

  function cariCust(q) {
    const kata = q.toLowerCase().split(/[\s-]+/).filter(Boolean);
    if (!kata.length) return customers.slice(0, 50);
    return customers.filter((c) => {
      const gabung = (c.nama + ' ' + c.no_hp).toLowerCase();
      return kata.every((k) => gabung.includes(k) || (angka(k) && angka(c.no_hp).includes(angka(k))));
    }).slice(0, 50);
  }
  function gambarMenu() {
    hasil = cariCust(inPilih.value);
    if (aktifIdx >= hasil.length) aktifIdx = hasil.length - 1;
    menuCust.innerHTML = `
      <button type="button" class="kombo-baru" data-baru><span class="kombo-plus">+</span><span>Tambah Baru</span></button>
      <div class="kombo-daftar">${hasil.length
        ? hasil.map((c, i) => `<div class="kombo-item ${i === aktifIdx ? 'aktif' : ''}" data-i="${i}" role="option">${esc(c.no_hp)} - ${esc(c.nama)}</div>`).join('')
        : '<div class="kombo-kosong">Customer tidak ditemukan. Klik "Tambah Baru" untuk mendaftarkannya.</div>'}</div>`;
    const el = menuCust.querySelector('.kombo-item.aktif');
    if (el) el.scrollIntoView({ block: 'nearest' });
  }
  const bukaMenu = () => { gambarMenu(); menuCust.hidden = false; inPilih.setAttribute('aria-expanded', 'true'); };
  const tutupMenu = () => { menuCust.hidden = true; aktifIdx = -1; inPilih.setAttribute('aria-expanded', 'false'); };

  function bukaCustBaru() {
    const q = inPilih.value.trim();
    boxCustBaru.hidden = false;
    if (q && !custTerpilih) {
      if (/^[\d+\s-]+$/.test(q)) document.getElementById('cbHp').value = q;
      else document.getElementById('cbNama').value = q;
    }
    document.getElementById(document.getElementById('cbNama').value ? 'cbHp' : 'cbNama').focus();
    boxCustBaru.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  inPilih.addEventListener('focus', () => { if (custTerpilih) inPilih.select(); bukaMenu(); });
  inPilih.addEventListener('input', () => {
    const c = customers.find((x) => labelCust(x) === inPilih.value);
    isiInfo(c || null);
    aktifIdx = -1;
    if (c) tutupMenu(); else bukaMenu();
  });
  inPilih.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (menuCust.hidden) bukaMenu();
      if (!hasil.length) return;
      aktifIdx = e.key === 'ArrowDown' ? Math.min(aktifIdx + 1, hasil.length - 1) : Math.max(aktifIdx - 1, 0);
      gambarMenu();
    } else if (e.key === 'Enter') {
      if (menuCust.hidden) return;
      e.preventDefault();
      const c = hasil[aktifIdx >= 0 ? aktifIdx : (hasil.length === 1 ? 0 : -1)];
      if (c) { pilihCustomer(c); tutupMenu(); }
    } else if (e.key === 'Escape') {
      tutupMenu();
    }
  });
  menuCust.addEventListener('mousedown', (e) => {
    e.preventDefault(); // kotak ketik tetap fokus
    const it = e.target.closest('.kombo-item');
    if (it) { pilihCustomer(hasil[Number(it.dataset.i)]); tutupMenu(); return; }
    if (e.target.closest('[data-baru]')) { tutupMenu(); bukaCustBaru(); }
  });
  menuCust.addEventListener('mousemove', (e) => {
    const it = e.target.closest('.kombo-item');
    if (!it || Number(it.dataset.i) === aktifIdx) return;
    menuCust.querySelectorAll('.kombo-item.aktif').forEach((x) => x.classList.remove('aktif'));
    aktifIdx = Number(it.dataset.i);
    it.classList.add('aktif');
  });
  inPilih.addEventListener('blur', tutupMenu);
  // Menu tertutup saat halaman digulir (seperti dropdown bawaan), supaya tidak ikut bergerak
  let tBuka = 0;
  inPilih.addEventListener('focus', () => { tBuka = Date.now(); });
  inPilih.addEventListener('click', () => { if (menuCust.hidden) { tBuka = Date.now(); bukaMenu(); } });
  const saatGulir = (e) => {
    if (!menuCust.isConnected) { document.removeEventListener('scroll', saatGulir, true); return; }
    if (menuCust.hidden || Date.now() - tBuka < 500) return;
    if (e.target && e.target.closest && e.target.closest('#menuCust')) return;
    tutupMenu();
  };
  document.addEventListener('scroll', saatGulir, true);
  inPilih.addEventListener('change', () => {
    if (custTerpilih) return;
    // Jika yang diketik cocok dengan satu nama saja, pilih otomatis
    const kata = inPilih.value.trim().toLowerCase();
    if (!kata) return;
    const cocok = customers.filter((x) => x.nama.toLowerCase() === kata);
    if (cocok.length === 1) pilihCustomer(cocok[0]);
  });

  document.getElementById('btnCustBaru').addEventListener('click', () => {
    if (boxCustBaru.hidden) bukaCustBaru(); else boxCustBaru.hidden = true;
  });
  document.getElementById('cbBatal').addEventListener('click', () => {
    boxCustBaru.hidden = true;
    cbError.hidden = true;
  });

  document.getElementById('cbSimpan').addEventListener('click', async () => {
    cbError.hidden = true;
    const tampilError = (m) => { cbError.textContent = m; cbError.hidden = false; };
    const nama = document.getElementById('cbNama').value.trim();
    const hp = rapikanHp(document.getElementById('cbHp').value);
    const alamat = document.getElementById('cbAlamat').value.trim();
    if (!nama) return tampilError('Nama customer wajib diisi.');
    if (hp.length < 8) return tampilError('Nomor kontak tidak valid.');

    const btn = document.getElementById('cbSimpan');
    btn.disabled = true;
    try {
      const { data: ada, error: e1 } = await db.from('customers').select('id,nama').eq('no_hp', hp).maybeSingle();
      if (e1) throw e1;
      let id;
      if (ada) {
        id = ada.id;
        toast(`Nomor ini sudah terdaftar atas nama ${ada.nama}`);
      } else {
        const ins = await db.from('customers').insert({ nama, no_hp: hp, alamat: alamat || null }).select('id').single();
        if (ins.error) throw ins.error;
        id = ins.data.id;
        toast('Customer tersimpan');
      }
      await muatCustomer(id);
      ['cbNama', 'cbHp', 'cbAlamat'].forEach((i) => { document.getElementById(i).value = ''; });
      boxCustBaru.hidden = true;
    } catch (err) {
      tampilError('Gagal menyimpan customer: ' + pesanError(err));
    } finally {
      btn.disabled = false;
    }
  });

  /* ----- Form servis ----- */
  const resetForm = () => {
    editId = null;
    editRow = null;
    form.reset();
    form.tanggal_masuk.value = hariIni();
    form.biaya.value = 0;
    form.hpp.value = 0;
    form.ongkir.value = 0;
    spare = [];
    hppManual = false;
    opsiTeknisi('');
    gambarSpare();
    pola.reset();
    tampilKunci();
    isiInfo(null);
    boxCustBaru.hidden = true;
    cbError.hidden = true;
    document.getElementById('judulForm').textContent = 'Catat Transaksi Servis';
    if (typeof pilihTab === 'function') pilihTab('umum');
    boxRiwayat.innerHTML = '';
    formError.hidden = true;
  };

  /* Riwayat servis customer yang dipilih */
  async function cekRiwayat() {
    if (!custTerpilih) { boxRiwayat.innerHTML = ''; return; }
    const c = custTerpilih;
    const { data: riwayat } = await db.from('servis')
      .select('id,tanggal_masuk,merk_hp,tipe_hp,kerusakan,biaya')
      .eq('customer_id', c.id)
      .order('tanggal_masuk', { ascending: false }).limit(10);
    if (!custTerpilih || custTerpilih.id !== c.id) return; // pilihan sudah berganti
    const daftar = (riwayat || []).filter((r) => r.id !== editId);
    boxRiwayat.innerHTML = daftar.length
      ? `<div class="riwayat"><strong>Riwayat servis ${esc(c.nama)} (${daftar.length}):</strong><ul>${daftar.map((r) =>
          `<li>${tglIndo(r.tanggal_masuk)} - ${esc(namaHp(r))} - ${esc(r.kerusakan)} (${rupiah(r.biaya)})</li>`).join('')}</ul></div>`
      : `<div class="riwayat muted">${esc(c.nama)} belum pernah servis sebelumnya.</div>`;
  }

  /* Simpan */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.hidden = true;
    const btn = document.getElementById('btnSimpan');
    btn.disabled = true;

    try {
      if (!custTerpilih) throw new Error('Pilih customer dari daftar, atau tambah dulu lewat tombol "+ Customer baru".');

      const jenis = form.jenis_kunci.value;
      let kunci = null;
      if (jenis === 'pola') {
        const u = pola.get();
        if (u.length > 0 && u.length < 4) throw new Error('Pola kunci harus menghubungkan minimal 4 titik.');
        kunci = u.length ? u.join('-') : null;
      } else {
        kunci = form.pin.value.trim() || null;
      }

      const jenisDipilih = [...form.querySelectorAll('input[name="jenis_kerusakan"]:checked')].map((c) => c.value);
      const ketKerusakan = form.ket_kerusakan.value.trim();
      if (!jenisDipilih.length) throw new Error('Pilih minimal satu jenis kerusakan.');
      if (jenisDipilih.includes('Lainnya') && !ketKerusakan) throw new Error('Isi keterangan kerusakan karena memilih "Lainnya".');
      const teksKerusakan = jenisDipilih.join(', ') + (ketKerusakan ? ' - ' + ketKerusakan : '');
      const payload = {
        customer_id: custTerpilih.id,
        tanggal_masuk: form.tanggal_masuk.value,
        nama_customer: custTerpilih.nama,
        no_hp: custTerpilih.no_hp,
        merk_hp: form.merk_hp.value.trim(),
        tipe_hp: form.tipe_hp.value.trim(),
        imei: form.imei.value.trim() || null,
        kerusakan: teksKerusakan,
        jenis_kerusakan: jenisDipilih,
        ket_kerusakan: ketKerusakan || null,
        kelengkapan: ambilKelengkapan(),
        kondisi_terima: form.kondisi_terima.value.trim() || null,
        jenis_kunci: kunci ? jenis : null,
        password_pola: kunci,
        biaya: Number(form.biaya.value || 0),
        garansi: form.garansi.value.trim() || null
      };

      // Sparepart, HPP, profit
      const spareBersih = spare.filter((s) => s.barang_id).map((s) => ({
        barang_id: s.barang_id,
        nama: (barangServis.find((b) => b.id === s.barang_id) || {}).nama || '',
        qty: Number(s.qty),
        harga_beli: Number(s.harga_beli || 0)
      }));
      if (spareBersih.some((s) => !Number.isInteger(s.qty) || s.qty < 1)) throw new Error('Jumlah sparepart harus bilangan bulat minimal 1.');
      if (spare.some((s) => !s.barang_id)) throw new Error('Ada baris sparepart yang belum memilih barang. Pilih barangnya atau hapus barisnya.');
      const hit = hitungProfit();
      payload.sparepart = spareBersih;
      payload.hpp = Number(form.hpp.value || 0);
      payload.ongkir = Number(form.ongkir.value || 0);
      payload.profit = hit.profit;
      payload.teknisi = form.teknisi.value || null;
      payload.persen_teknisi = hit.persen;
      payload.bagian_teknisi = hit.bagian;

      // Servis yang sudah dibatalkan tidak memakai stok
      const dibatalkan = editId ? !!(editRow && editRow.tanggal_cancel) : false;
      const keluar = {};
      if (!dibatalkan) spareBersih.forEach((s) => { keluar[s.barang_id] = (keluar[s.barang_id] || 0) + s.qty; });

      const stokSekarang = await muatBarang(false);
      const lama = editId ? await mutasiRef('servis', editId) : { peta: {} };
      const delta = {};
      Object.keys({ ...keluar, ...lama.peta }).forEach((bid) => { delta[bid] = -(keluar[bid] || 0) - (lama.peta[bid] || 0); });
      const kurang = yangAkanMinus(stokSekarang, delta);
      if (kurang.length && !confirm('Stok tidak cukup untuk:\n- ' + kurang.join('\n- ') + '\n\nTetap simpan transaksi?')) {
        btn.disabled = false;
        return;
      }

      let sid = editId;
      if (editId) {
        const res = await db.from('servis').update(payload).eq('id', editId);
        if (res.error) throw res.error;
      } else {
        sid = (await sisipDenganKode('servis', 'no_servis', 'SV', payload.tanggal_masuk, payload)).id;
      }
      await sinkronMutasi('servis', sid, Object.entries(keluar).map(([bid, q]) => ({
        tanggal: payload.tanggal_masuk,
        barang_id: bid,
        jenis: 'servis',
        qty: -q,
        keterangan: `Servis ${payload.nama_customer} - ${namaHp(payload)}`
      })));

      if (editId) {
        toast('Transaksi diperbarui');
        location.hash = '#/servis/daftar';
        return;
      }
      toast('Transaksi tersimpan');
      resetForm();
      await muatStokDanTeknisi();
    } catch (err) {
      formError.textContent = 'Gagal menyimpan: ' + pesanError(err);
      formError.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('btnBatal').addEventListener('click', () => {
    if (editId) location.hash = '#/servis/daftar';
    else { resetForm(); formError.hidden = true; }
  });

  /* Tab Umum / PIN-Pola */
  const pilihTab = (nama) => {
    content.querySelectorAll('.tab').forEach((b) => b.classList.toggle('aktif', b.dataset.tab === nama));
    content.querySelectorAll('.tabpane').forEach((p) => { p.hidden = p.dataset.pane !== nama; });
  };
  content.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]');
    if (b) pilihTab(b.dataset.tab);
  });

  /* Mode ubah: isi form dari transaksi yang dipilih di Daftar transaksi */
  async function bukaUbah(id) {
    const { data: r, error } = await db.from('servis').select('*').eq('id', id).maybeSingle();
    if (error || !r) {
      formError.textContent = error ? 'Gagal memuat transaksi: ' + pesanError(error) : 'Transaksi tidak ditemukan.';
      formError.hidden = false;
      return;
    }
    editId = r.id;
    editRow = r;
    form.tanggal_masuk.value = r.tanggal_masuk;
    form.merk_hp.value = r.merk_hp || '';
    form.tipe_hp.value = r.tipe_hp;
    form.imei.value = r.imei || '';
    const jenisLama = (Array.isArray(r.jenis_kerusakan) && r.jenis_kerusakan.length) ? r.jenis_kerusakan : jenisKerusakanServis(r);
    form.querySelectorAll('input[name="jenis_kerusakan"]').forEach((c) => { c.checked = jenisLama.includes(c.value); });
    form.ket_kerusakan.value = (Array.isArray(r.jenis_kerusakan) && r.jenis_kerusakan.length) ? (r.ket_kerusakan || '') : r.kerusakan;
    isiKelengkapan(r.kelengkapan);
    form.kondisi_terima.value = r.kondisi_terima || '';
    if (r.jenis_kunci === 'pola' && r.password_pola) {
      form.jenis_kunci.value = 'pola';
      form.pin.value = '';
      pola.set(String(r.password_pola).split('-').map(Number));
    } else {
      form.jenis_kunci.value = 'pin';
      form.pin.value = r.password_pola || '';
      pola.reset();
    }
    tampilKunci();
    form.biaya.value = r.biaya;
    form.garansi.value = r.garansi || '';
    form.ongkir.value = r.ongkir || 0;
    spare = (Array.isArray(r.sparepart) ? r.sparepart : []).map((s) => ({
      barang_id: s.barang_id, qty: s.qty, harga_beli: Number(s.harga_beli || 0)
    }));
    hppManual = Number(r.hpp || 0) !== hppOtomatis();
    opsiTeknisi(r.teknisi || '', r.teknisi, r.persen_teknisi);
    gambarSpare();
    form.hpp.value = r.hpp || 0;
    hitungProfit();
    pilihCustomer(customers.find((c) => c.id === r.customer_id) || null);
    document.getElementById('judulForm').textContent = 'Ubah Transaksi Servis';
  }

  (async () => {
    resetForm();
    await Promise.all([muatCustomer(), muatStokDanTeknisi()]);
    if (idUbah) await bukaUbah(idUbah);
  })();
}

/* ---------- Data Customer ---------- */
async function viewCustomerList() {
  content.innerHTML = `
    <h1 class="judul-halaman">Data Customer</h1>
    <div class="card">
      ${kotakCari('cariCust', 'Cari nama, nomor telepon, atau alamat')}
      <div id="listCust" style="margin-top:14px" class="muted">Memuat...</div>
    </div>`;
  const box = document.getElementById('listCust');
  let semua = [];
  const total = {};

  const tbl = tabelRef(box, {
    urutAwal: 0, arahAwal: 'asc',
    kolom: [
      { t: 'Nama', sort: (x) => x.nama.toLowerCase(), sel: (x) => `<a class="kode" href="#/customer/${esc(x.id)}">${esc(x.nama)}</a>` },
      { t: 'No. telepon', sort: (x) => x.no_hp, sel: (x) => esc(x.no_hp) },
      { t: 'Alamat', sel: (x) => esc(x.alamat || '-') },
      { t: 'Jumlah servis', num: true, sort: (x) => (total[x.id] || { n: 0 }).n, sel: (x) => (total[x.id] || { n: 0 }).n },
      { t: 'Total biaya', num: true, sort: (x) => (total[x.id] || { biaya: 0 }).biaya, sel: (x) => rupiah((total[x.id] || { biaya: 0 }).biaya) }
    ],
    aksi: (x) => aksiIkon(x.id),
    kosong: '<p class="muted">Belum ada customer. Customer otomatis tersimpan saat membuat transaksi servis.</p>',
    catatan: 'Ikon mata membuka riwayat servis customer.'
  });
  const tampil = () => {
    const kata = document.getElementById('cariCust').value.trim().toLowerCase();
    tbl.gambar(semua.filter((x) => !kata || x.nama.toLowerCase().includes(kata) || x.no_hp.includes(kata) ||
      String(x.alamat || '').toLowerCase().includes(kata)));
  };

  async function muat() {
    const [c, s] = await Promise.all([
      db.from('customers').select('id,nama,no_hp,alamat').order('nama'),
      db.from('servis').select('customer_id,biaya').limit(5000)
    ]);
    if (c.error || s.error) return tampilkanError(box, c.error || s.error);
    Object.keys(total).forEach((k) => delete total[k]);
    (s.data || []).forEach((r) => {
      const t = total[r.customer_id] || (total[r.customer_id] = { n: 0, biaya: 0 });
      t.n += 1;
      t.biaya += Number(r.biaya || 0);
    });
    semua = c.data || [];
    tampil();
  }

  function formUbah(x) {
    const el = bukaModal('Ubah customer', `
      <form id="formCustUbah" autocomplete="off">
        <div class="grid" style="grid-template-columns:1fr">
          <label>Nama customer<input name="nama" required value="${esc(x.nama)}"></label>
          <label>Kontak (WhatsApp)<input name="no_hp" type="tel" inputmode="tel" required value="${esc(x.no_hp)}"></label>
          <label>Alamat<input name="alamat" value="${esc(x.alamat || '')}"></label>
        </div>
        <div class="error" id="cuError" hidden></div>
        <div class="row"><button class="btn" type="submit">Simpan</button>
          <button class="btn ghost" type="button" data-tutup>Batal</button></div>
      </form>`);
    const f = el.querySelector('#formCustUbah');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = el.querySelector('#cuError');
      err.hidden = true;
      const nama = f.nama.value.trim(), hp = rapikanHp(f.no_hp.value);
      if (!nama || hp.length < 8) { err.textContent = 'Isi nama dan nomor HP yang benar.'; err.hidden = false; return; }
      const { error } = await db.from('customers').update({ nama, no_hp: hp, alamat: f.alamat.value.trim() || null }).eq('id', x.id);
      if (error) {
        err.textContent = error.code === '23505' ? 'Nomor HP itu sudah dipakai customer lain.' : 'Gagal menyimpan: ' + pesanError(error);
        err.hidden = false;
        return;
      }
      tutupModal();
      toast('Customer diperbarui');
      muat();
    });
  }

  box.addEventListener('click', async (e) => {
    const lihat = e.target.closest('[data-lihat]');
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    if (lihat) { location.hash = '#/customer/' + lihat.dataset.lihat; return; }
    if (ubah) { const x = semua.find((r) => r.id === ubah.dataset.ubah); if (x) formUbah(x); return; }
    if (hapus) {
      const x = semua.find((r) => r.id === hapus.dataset.hapus);
      if (!x) return;
      if ((total[x.id] || { n: 0 }).n > 0) {
        return toast(`${x.nama} masih punya ${(total[x.id]).n} riwayat servis, jadi tidak bisa dihapus.`);
      }
      if (!confirm(`Hapus customer ${x.nama}?`)) return;
      const { error } = await db.from('customers').delete().eq('id', x.id);
      if (error) return toast(error.code === '23503' ? 'Customer masih punya riwayat servis, tidak bisa dihapus.' : 'Gagal menghapus: ' + pesanError(error));
      toast('Customer dihapus');
      muat();
    }
  });
  document.getElementById('cariCust').addEventListener('input', tampil);
  muat();
}

async function viewCustomerDetail(id) {
  content.innerHTML = `<p><a href="#/customer">&larr; Kembali ke daftar customer</a></p><div id="detail" class="muted">Memuat...</div>`;

  const [c, s] = await Promise.all([
    db.from('customers').select('id,nama,no_hp,alamat,created_at').eq('id', id).maybeSingle(),
    db.from('servis').select('id,tanggal_masuk,merk_hp,tipe_hp,imei,kerusakan,biaya')
      .eq('customer_id', id).order('tanggal_masuk', { ascending: false })
  ]);
  const box = document.getElementById('detail');
  if (c.error || s.error) return tampilkanError(box, c.error || s.error);
  if (!c.data) { box.textContent = 'Customer tidak ditemukan.'; return; }

  const rows = s.data || [];
  const totalBiaya = rows.reduce((t, r) => t + Number(r.biaya || 0), 0);

  box.className = '';
  box.innerHTML = `
    <h1>${esc(c.data.nama)}</h1>
    <div class="stats">
      <div class="stat"><div class="k">No. telepon</div><div class="v" style="font-size:1.05rem">${esc(c.data.no_hp)}</div></div>
      <div class="stat"><div class="k">Alamat</div><div class="v" style="font-size:1.05rem">${esc(c.data.alamat || '-')}</div></div>
      <div class="stat"><div class="k">Jumlah servis</div><div class="v">${rows.length}</div></div>
      <div class="stat"><div class="k">Total biaya</div><div class="v">${rupiah(totalBiaya)}</div></div>
    </div>
    <div class="card">
      <h2>Riwayat servis</h2>
      ${rows.length ? `<div class="tablewrap"><table>
        <thead><tr><th>Tanggal masuk</th><th>HP</th><th>IMEI</th><th>Kerusakan</th><th class="num">Biaya</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${tglIndo(r.tanggal_masuk)}</td><td>${esc(namaHp(r))}</td>
          <td>${esc(r.imei || '-')}</td><td>${esc(r.kerusakan)}</td><td class="num">${rupiah(r.biaya)}</td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">Belum ada riwayat servis.</p>'}
    </div>`;
}

/* =====================================================
   PENGATURAN
   ===================================================== */
const JENIS_BAYAR = { cash: 'Cash', transfer: 'Transfer', debit_toko: 'Debit toko' };

const KERTAS = {
  a4:  { label: 'A4' },
  a5:  { label: 'A5' },
  s80: { label: 'Struk 80 mm', lebar: 80 },
  s58: { label: 'Struk 58 mm', lebar: 58 }
};
const TEMPLATE_WA_DEFAULT = `Halo {nama}, HP Anda ({hp}) sudah selesai diservis.
Kerusakan: {kerusakan}
Biaya: {biaya}
Garansi: {garansi}

Silakan diambil di {toko}. Terima kasih.`;
const NOTA_DEFAULT = { nama_toko: '', alamat: '', telepon: '', kertas: 'a4', tinggi_struk: 150, margin: 12, catatan_kaki: '', pesan_wa: '' };
const KETERANGAN_WA = [['{nama}', 'nama customer'], ['{hp}', 'merk dan tipe HP'], ['{kerusakan}', 'kerusakan'], ['{biaya}', 'biaya servis'],
  ['{garansi}', 'garansi'], ['{toko}', 'nama toko'], ['{kode}', 'kode servis'], ['{tanggal_masuk}', 'tanggal masuk'], ['{tanggal_selesai}', 'tanggal selesai']];

// Isi template: baris yang berisi data kosong (misalnya garansi belum diisi) otomatis dibuang
function isiTemplateWa(template, r) {
  const nilai = {
    nama: r.nama_customer, hp: namaHp(r), kerusakan: r.kerusakan, biaya: rupiah(r.biaya),
    garansi: r.garansi, toko: namaToko(), kode: r.no_servis,
    tanggal_masuk: r.tanggal_masuk ? tglIndo(r.tanggal_masuk) : '', tanggal_selesai: r.tanggal_selesai ? tglIndo(r.tanggal_selesai) : ''
  };
  const kosong = (k) => k in nilai && String(nilai[k] ?? '').trim() === '';
  const baris = [];
  String(template).split('\n').forEach((l) => {
    const pakai = [...l.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
    const adaKosong = pakai.some(kosong);
    // Baris label pendek seperti "Garansi: {garansi}" dibuang bila datanya kosong; baris lain memakai tanda "-"
    if (adaKosong && pakai.length === 1 && l.replace(/\{\w+\}/g, '').trim().length <= 25) return;
    baris.push(l.replace(/\{(\w+)\}/g, (m, k) => (kosong(k) ? '-' : m)));
  });
  return baris.join('\n').replace(/\{(\w+)\}/g, (m, k) => (k in nilai ? String(nilai[k]) : m))
    .replace(/\n{3,}/g, '\n\n').trim();
}
const pesanWaSelesai = (r) => isiTemplateWa(String(PENGATURAN.nota.pesan_wa || '').trim() || TEMPLATE_WA_DEFAULT, r);
let PENGATURAN = { nota: { ...NOTA_DEFAULT } };

const namaToko = () => String(PENGATURAN.nota.nama_toko || '').trim() || CONFIG.NAMA_TOKO;
const catatanKaki = () => String(PENGATURAN.nota.catatan_kaki || '').trim() ||
  `Terima kasih telah mempercayakan servis HP Anda kepada ${namaToko()}.`;

async function muatPengaturan() {
  try {
    const { data, error } = await db.from('pengaturan').select('key,nilai');
    if (error) throw error;
    (data || []).forEach((r) => {
      if (r.key === 'nota') PENGATURAN.nota = { ...NOTA_DEFAULT, ...(r.nilai || {}) };
    });
  } catch (e) {
    console.warn('Pengaturan belum bisa dimuat (migrasi SQL belum dijalankan?):', e.message || e);
  }
}

// CSS cetak sesuai pengaturan kertas nota
function gayaCetakNota() {
  const n = PENGATURAN.nota;
  const k = KERTAS[n.kertas] || KERTAS.a4;
  const m = Math.max(0, Number(n.margin) || 0);
  if (k.lebar) {
    const tinggi = Math.max(50, Number(n.tinggi_struk) || 150);
    const lebarIsi = Math.max(20, k.lebar - 2 * m);
    return `@page{size:${k.lebar}mm ${tinggi}mm;margin:${m}mm}` +
      `@media print{.nota{width:${lebarIsi}mm;font-size:${k.lebar === 58 ? 10 : 11}px}.nota-tbl{font-size:1em}.nota-judul{font-size:1.1em}}`;
  }
  return `@page{size:${k.label};margin:${m}mm}`;
}

/* ---------- Tema (tersimpan per perangkat) ---------- */
function ambilTema() {
  try { return localStorage.getItem('ponselia_tema') === 'gelap' ? 'gelap' : 'terang'; } catch (e) { return 'terang'; }
}
function terapkanTema(tema, simpan) {
  document.documentElement.dataset.theme = tema === 'gelap' ? 'dark' : 'light';
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', tema === 'gelap' ? '#1e293b' : '#ffffff'));
  if (simpan) { try { localStorage.setItem('ponselia_tema', tema); } catch (e) { /* abaikan */ } }
}

/* ---------- Pengaturan > Pembayaran ---------- */
async function viewPembayaran() {
  content.innerHTML = `
    <h1>Pengaturan</h1>
    ${subTabs('pembayaran', 'pengaturan')}
    <div class="card">
      <div class="blok-judul">
        <h2 style="margin:0">Metode pembayaran</h2>
        <button class="btn small" type="button" id="btnBayarBaru">+ Metode pembayaran</button>
      </div>
      <p class="muted" style="margin-top:0">Pilihan jenis: Cash, Transfer, dan Debit toko.</p>

      <form id="formBayar" class="form-inline" hidden autocomplete="off">
        <div class="grid">
          <label>Jenis pembayaran
            <select name="jenis">${Object.entries(JENIS_BAYAR).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
          </label>
          <label class="cekitem" style="align-self:end"><input type="checkbox" name="aktif" checked> Aktif</label>
          <label data-rek>Nama bank<input name="bank" placeholder="contoh: BCA"></label>
          <label data-rek>Nomor rekening / kartu<input name="nomor" inputmode="numeric"></label>
          <label class="full" data-rek>Atas nama (pemilik)<input name="pemilik"></label>
        </div>
        <div class="error" id="bayarError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="bayarSimpan">Simpan</button>
          <button class="btn ghost" type="button" id="bayarBatal">Batal</button>
        </div>
      </form>

      <div id="listBayar" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formBayar');
  const box = document.getElementById('listBayar');
  const err = document.getElementById('bayarError');
  let rows = [];
  let editId = null;

  const aturRek = () => {
    const cash = form.jenis.value === 'cash';
    form.querySelectorAll('[data-rek]').forEach((el) => { el.hidden = cash; });
  };
  const tutupForm = () => { form.hidden = true; editId = null; err.hidden = true; };
  const bukaForm = (r) => {
    editId = r ? r.id : null;
    form.reset();
    form.jenis.value = r ? r.jenis : 'cash';
    form.bank.value = r ? (r.bank || '') : '';
    form.nomor.value = r ? (r.nomor || '') : '';
    form.pemilik.value = r ? (r.pemilik || '') : '';
    form.aktif.checked = r ? !!r.aktif : true;
    aturRek();
    err.hidden = true;
    form.hidden = false;
  };
  form.jenis.addEventListener('change', aturRek);
  document.getElementById('btnBayarBaru').addEventListener('click', () => bukaForm(null));
  document.getElementById('bayarBatal').addEventListener('click', tutupForm);

  function gambar() {
    box.className = '';
    box.innerHTML = rows.length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>No</th><th>Jenis</th><th>Bank</th><th>Nomor</th><th>Pemilik</th><th>Status</th><th></th></tr></thead>
        <tbody>${rows.map((r, i) => `<tr>
          <td>${i + 1}</td>
          <td>${esc(JENIS_BAYAR[r.jenis] || r.jenis)}</td>
          <td>${esc(r.bank || '-')}</td>
          <td>${esc(r.nomor || '-')}</td>
          <td>${esc(r.pemilik || '-')}</td>
          <td><button class="btn ghost small" data-aktif="${esc(r.id)}">${r.aktif ? '✅ Aktif' : '⛔ Nonaktif'}</button></td>
          <td class="act">
            <button class="btn ghost small" data-ubah="${esc(r.id)}">Ubah</button>
            <button class="btn danger small" data-hapus="${esc(r.id)}">Hapus</button>
          </td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">Belum ada metode pembayaran. Klik "+ Metode pembayaran" untuk menambah.</p>';
  }
  async function muat() {
    const { data, error } = await db.from('metode_bayar').select('*').order('created_at');
    if (error) return tampilkanError(box, error);
    rows = data || [];
    gambar();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const jenis = form.jenis.value;
    const payload = {
      jenis,
      bank: jenis === 'cash' ? null : (form.bank.value.trim() || null),
      nomor: jenis === 'cash' ? null : (form.nomor.value.trim() || null),
      pemilik: jenis === 'cash' ? null : (form.pemilik.value.trim() || null),
      aktif: form.aktif.checked
    };
    if (jenis !== 'cash' && !payload.bank) {
      err.textContent = 'Nama bank wajib diisi untuk Transfer dan Debit toko.';
      err.hidden = false;
      return;
    }
    const btn = document.getElementById('bayarSimpan');
    btn.disabled = true;
    const res = editId ? await db.from('metode_bayar').update(payload).eq('id', editId)
                       : await db.from('metode_bayar').insert(payload);
    btn.disabled = false;
    if (res.error) { err.textContent = 'Gagal menyimpan: ' + pesanError(res.error); err.hidden = false; return; }
    toast('Metode pembayaran tersimpan');
    tutupForm();
    muat();
  });

  box.addEventListener('click', async (e) => {
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    const aktif = e.target.closest('[data-aktif]');
    if (ubah) { bukaForm(rows.find((x) => x.id === ubah.dataset.ubah)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    if (aktif) {
      const r = rows.find((x) => x.id === aktif.dataset.aktif);
      const { error } = await db.from('metode_bayar').update({ aktif: !r.aktif }).eq('id', r.id);
      if (error) return toast('Gagal mengubah: ' + pesanError(error));
      muat();
    }
    if (hapus) {
      const r = rows.find((x) => x.id === hapus.dataset.hapus);
      if (!r || !confirm(`Hapus metode pembayaran ${JENIS_BAYAR[r.jenis] || ''} ${r.bank || ''}?`)) return;
      const { error } = await db.from('metode_bayar').delete().eq('id', r.id);
      if (error) return toast('Gagal menghapus: ' + pesanError(error));
      toast('Dihapus');
      muat();
    }
  });

  muat();
}

/* ---------- Pengaturan > Tampilan ---------- */
function viewTampilan() {
  const tema = ambilTema();
  content.innerHTML = `
    <h1>Pengaturan</h1>
    ${subTabs('tampilan', 'pengaturan')}
    <div class="card">
      <h2>Tampilan aplikasi</h2>
      <div class="pilih-tema">
        <label><input type="radio" name="tema" value="terang" ${tema === 'terang' ? 'checked' : ''}>
          <span class="contoh terang">Contoh tampilan</span>☀️ Terang</label>
        <label><input type="radio" name="tema" value="gelap" ${tema === 'gelap' ? 'checked' : ''}>
          <span class="contoh gelap">Contoh tampilan</span>🌙 Gelap</label>
      </div>
      <p class="muted" style="margin-bottom:0">Pilihan ini tersimpan di perangkat yang sedang dipakai, jadi laptop dan HP bisa berbeda.</p>
    </div>`;
  content.querySelectorAll('input[name="tema"]').forEach((r) =>
    r.addEventListener('change', () => { terapkanTema(r.value, true); toast('Tampilan diubah'); }));
}

/* ---------- Pengaturan > Persentase teknisi ---------- */
async function viewPersentase() {
  content.innerHTML = `
    <h1>Pengaturan</h1>
    ${subTabs('persentase', 'pengaturan')}
    <div class="card">
      <div class="blok-judul">
        <h2 style="margin:0">Persentase teknisi</h2>
        <button class="btn small" type="button" id="btnPersenBaru">+ Tambah admin dan teknisi</button>
      </div>
      <p class="muted" style="margin-top:0">Persentase dari seluruh profit yang menjadi bagian teknisi (atau admin).</p>

      <form id="formPersen" class="form-inline" hidden autocomplete="off">
        <div class="grid">
          <label>Nama<input name="nama" required></label>
          <label>Persentase (%)<input name="persen" type="number" min="0" max="100" step="0.5" inputmode="decimal" required></label>
        </div>
        <div class="error" id="persenError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="persenSimpan">Simpan</button>
          <button class="btn ghost" type="button" id="persenBatal">Batal</button>
        </div>
      </form>

      <div id="listPersen" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formPersen');
  const box = document.getElementById('listPersen');
  const err = document.getElementById('persenError');
  let rows = [];
  let editId = null;

  const tutupForm = () => { form.hidden = true; editId = null; err.hidden = true; };
  const bukaForm = (r) => {
    editId = r ? r.id : null;
    form.reset();
    form.nama.value = r ? r.nama : '';
    form.persen.value = r ? r.persen : '';
    err.hidden = true;
    form.hidden = false;
    form.nama.focus();
  };
  document.getElementById('btnPersenBaru').addEventListener('click', () => bukaForm(null));
  document.getElementById('persenBatal').addEventListener('click', tutupForm);

  function gambar() {
    const total = rows.reduce((t, r) => t + Number(r.persen || 0), 0);
    box.className = '';
    box.innerHTML = rows.length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>No</th><th>Nama</th><th>Persentase</th><th></th></tr></thead>
        <tbody>${rows.map((r, i) => `<tr>
          <td>${i + 1}</td><td>${esc(r.nama)}</td><td>${Number(r.persen)} %</td>
          <td class="act">
            <button class="btn ghost small" data-ubah="${esc(r.id)}">Ubah</button>
            <button class="btn danger small" data-hapus="${esc(r.id)}">Hapus</button>
          </td></tr>`).join('')}</tbody></table></div>
      <p class="${total > 100 ? 'error' : 'muted'}" style="margin:8px 0 0">Total persentase: ${total} %${total > 100 ? ' (melebihi 100%, periksa kembali)' : ''}</p>`
      : '<p class="muted">Belum ada data. Klik "+ Tambah admin dan teknisi".</p>';
  }
  async function muat() {
    const { data, error } = await db.from('persentase_teknisi').select('*').order('created_at');
    if (error) return tampilkanError(box, error);
    rows = data || [];
    gambar();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const nama = form.nama.value.trim();
    const persen = Number(form.persen.value);
    if (!nama) { err.textContent = 'Nama wajib diisi.'; err.hidden = false; return; }
    if (!(persen >= 0 && persen <= 100)) { err.textContent = 'Persentase harus antara 0 sampai 100.'; err.hidden = false; return; }
    const btn = document.getElementById('persenSimpan');
    btn.disabled = true;
    const res = editId ? await db.from('persentase_teknisi').update({ nama, persen }).eq('id', editId)
                       : await db.from('persentase_teknisi').insert({ nama, persen });
    btn.disabled = false;
    if (res.error) { err.textContent = 'Gagal menyimpan: ' + pesanError(res.error); err.hidden = false; return; }
    toast('Persentase tersimpan');
    tutupForm();
    muat();
  });

  box.addEventListener('click', async (e) => {
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    if (ubah) { bukaForm(rows.find((x) => x.id === ubah.dataset.ubah)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    if (hapus) {
      const r = rows.find((x) => x.id === hapus.dataset.hapus);
      if (!r || !confirm(`Hapus ${r.nama} dari daftar persentase?`)) return;
      const { error } = await db.from('persentase_teknisi').delete().eq('id', r.id);
      if (error) return toast('Gagal menghapus: ' + pesanError(error));
      toast('Dihapus');
      muat();
    }
  });

  muat();
}

/* ---------- Pengaturan > Nota ---------- */
function viewPengNota() {
  const n = PENGATURAN.nota;
  content.innerHTML = `
    <h1>Pengaturan</h1>
    ${subTabs('nota', 'pengaturan')}
    <div class="card">
      <h2>Pengaturan nota</h2>
      <form id="formNota" autocomplete="off">
        <div class="blok">
          <h3>Identitas toko di nota</h3>
          <div class="grid">
            <label>Nama toko<input name="nama_toko" value="${esc(n.nama_toko || CONFIG.NAMA_TOKO)}"></label>
            <label>Nomor telepon toko<input name="telepon" type="tel" value="${esc(n.telepon)}"></label>
            <label class="full">Alamat toko<input name="alamat" value="${esc(n.alamat)}"></label>
            <label class="full">Catatan kaki nota
              <textarea name="catatan_kaki" rows="2" placeholder="Kosongkan untuk memakai kalimat terima kasih bawaan">${esc(n.catatan_kaki)}</textarea></label>
          </div>
        </div>
        <div class="blok">
          <h3>Kertas dan cetak</h3>
          <div class="grid">
            <label>Ukuran kertas
              <select name="kertas">${Object.entries(KERTAS).map(([k, v]) =>
                `<option value="${k}" ${n.kertas === k ? 'selected' : ''}>${v.label}</option>`).join('')}</select></label>
            <label>Margin (mm)<input name="margin" type="number" min="0" max="30" step="1" value="${esc(n.margin)}"></label>
            <label data-struk>Tinggi kertas struk (mm)<input name="tinggi_struk" type="number" min="50" max="600" step="10" value="${esc(n.tinggi_struk)}"></label>
          </div>
          <p class="muted" style="margin:10px 0 0">Untuk printer struk, atur tinggi sesuai panjang nota. Setelah menyimpan, coba cetak satu nota untuk memastikan ukurannya pas.</p>
        </div>
        <div class="blok">
          <h3>Pesan WhatsApp saat servis selesai</h3>
          <p class="muted" style="margin:0 0 10px">Dipakai oleh tombol "Kabari WhatsApp" di Status servis. Tulis kata kunci dalam kurung kurawal; nanti diganti otomatis dengan data servis. Baris pendek seperti "Garansi: {garansi}" dihapus sendiri bila datanya kosong.</p>
          <textarea name="pesan_wa" id="pesanWa" rows="7" maxlength="1000">${esc(n.pesan_wa || TEMPLATE_WA_DEFAULT)}</textarea>
          <div class="kata-kunci">${KETERANGAN_WA.map(([k, t]) => `<button type="button" class="chip-kecil" data-sisip="${esc(k)}" title="${esc(t)}">${esc(k)}</button>`).join('')}</div>
          <div class="row" style="margin:8px 0 0"><button type="button" class="btn ghost small" id="waReset">Pakai teks bawaan</button></div>
          <h4 style="margin:14px 0 6px">Contoh hasil</h4>
          <pre class="pratinjau-wa" id="pratinjauWa"></pre>
        </div>
        <div class="error" id="notaError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="notaSimpan">Simpan pengaturan</button>
        </div>
      </form>
    </div>`;

  const form = document.getElementById('formNota');
  const aturStruk = () => {
    const struk = !!(KERTAS[form.kertas.value] || {}).lebar;
    form.querySelector('[data-struk]').hidden = !struk;
  };
  form.kertas.addEventListener('change', aturStruk);
  aturStruk();

  const contohServis = { nama_customer: 'Budi', merk_hp: 'Oppo', tipe_hp: 'A2', kerusakan: 'LCD', biaya: 150000, garansi: '1 bulan',
    no_servis: 'SV-' + hariIni().replace(/-/g, '') + '-001', tanggal_masuk: hariIni(), tanggal_selesai: hariIni() };
  const segarkanWa = () => { document.getElementById('pratinjauWa').textContent = isiTemplateWa(form.pesan_wa.value.trim() || TEMPLATE_WA_DEFAULT, contohServis); };
  form.pesan_wa.addEventListener('input', segarkanWa);
  document.getElementById('waReset').addEventListener('click', () => { form.pesan_wa.value = TEMPLATE_WA_DEFAULT; segarkanWa(); });
  form.addEventListener('click', (e) => {
    const k = e.target.closest('[data-sisip]');
    if (!k) return;
    const t = form.pesan_wa, awal = t.selectionStart, akhir = t.selectionEnd;
    t.value = t.value.slice(0, awal) + k.dataset.sisip + t.value.slice(akhir);
    t.focus(); t.selectionStart = t.selectionEnd = awal + k.dataset.sisip.length;
    segarkanWa();
  });
  segarkanWa();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = document.getElementById('notaError');
    err.hidden = true;
    const nilai = {
      nama_toko: form.nama_toko.value.trim(),
      telepon: form.telepon.value.trim(),
      alamat: form.alamat.value.trim(),
      catatan_kaki: form.catatan_kaki.value.trim(),
      pesan_wa: form.pesan_wa.value.trim() === TEMPLATE_WA_DEFAULT ? '' : form.pesan_wa.value.trim().slice(0, 1000),
      kertas: form.kertas.value,
      margin: Math.min(30, Math.max(0, Number(form.margin.value) || 0)),
      tinggi_struk: Math.min(600, Math.max(50, Number(form.tinggi_struk.value) || 150))
    };
    const btn = document.getElementById('notaSimpan');
    btn.disabled = true;
    const { error } = await db.from('pengaturan').upsert({ key: 'nota', nilai, updated_at: new Date().toISOString() });
    btn.disabled = false;
    if (error) { err.textContent = 'Gagal menyimpan: ' + pesanError(error); err.hidden = false; return; }
    PENGATURAN.nota = { ...NOTA_DEFAULT, ...nilai };
    const brand = document.querySelector('.topbar .brand');
    if (brand) brand.textContent = namaToko();
    toast('Pengaturan nota tersimpan');
  });
}

/* =====================================================
   PEMBELIAN
   ===================================================== */
const hitungTotal = (items) => items.reduce((t, i) => t + Number(i.qty || 0) * Number(i.harga || 0), 0);

async function viewPembelianList() {
  content.innerHTML = `
    <h1>Pembelian</h1>
    <div class="card">
      <div class="blok-judul"><h2 style="margin:0">Daftar pembelian</h2>
        <a class="btn" href="#/pembelian/baru">+ Tambah transaksi</a></div>
      ${barTabel({
        idCari: 'cariBeli', placeholder: 'Cari nomor pembelian atau supplier',
        namaKolom: ['No pembelian', 'Tanggal', 'Supplier', 'Item', 'Total'],
        filterHtml: `<label>Dari <input type="date" id="beliDari"></label>
          <label>Sampai <input type="date" id="beliSampai"></label>
          <label>Supplier <select id="beliSupplier"><option value="">Semua</option></select></label>
          <button type="button" class="btn ghost small" id="beliReset">Atur ulang</button>`
      })}
      <div id="listBeli" class="muted">Memuat...</div>
    </div>`;
  const box = document.getElementById('listBeli');
  let rows = [];

  const tbl = tabelRef(box, {
    urutAwal: 1, arahAwal: 'desc',
    kolom: [
      { t: 'No pembelian', sort: (r) => r.no_pembelian || '', sel: (r) => `<a class="kode" href="#/pembelian/lihat/${esc(r.id)}">${esc(r.no_pembelian)}</a>` },
      { t: 'Tanggal', sort: (r) => r.tanggal, sel: (r) => tglIndo(r.tanggal) },
      { t: 'Supplier', sort: (r) => String(r.supplier || '').toLowerCase(), kelas: 'rata-kiri', sel: (r) => esc(r.supplier) },
      { t: 'Item', num: true, sort: (r) => (Array.isArray(r.items) ? r.items.length : 0), sel: (r) => (Array.isArray(r.items) ? r.items.length : 0) },
      { t: 'Total', num: true, sort: (r) => Number(r.total), sel: (r) => rupiah(r.total) }
    ],
    aksi: (r) => aksiIkon(r.id),
    kosong: '<p class="muted">Tidak ada transaksi pembelian yang cocok.</p>'
  });
  pasangBarTabel(tbl, 'daftar-pembelian');

  function gambar() {
    const kata = document.getElementById('cariBeli').value.trim().toLowerCase();
    const dari = document.getElementById('beliDari').value;
    const sampai = document.getElementById('beliSampai').value;
    const sup = document.getElementById('beliSupplier').value;
    tbl.gambar(rows.filter((r) => {
      if (dari && r.tanggal < dari) return false;
      if (sampai && r.tanggal > sampai) return false;
      if (sup && r.supplier !== sup) return false;
      return !kata || String(r.no_pembelian).toLowerCase().includes(kata) || String(r.supplier).toLowerCase().includes(kata);
    }));
  }
  async function muat() {
    const { data, error } = await db.from('pembelian')
      .select('id,no_pembelian,tanggal,supplier,total,items')
      .order('tanggal', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(300);
    if (error) return tampilkanError(box, error);
    rows = data || [];
    const sel = document.getElementById('beliSupplier'), pilih = sel.value;
    const daftar = [...new Set(rows.map((r) => r.supplier).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'id'));
    sel.innerHTML = '<option value="">Semua</option>' + daftar.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
    sel.value = pilih;
    gambar();
  }

  box.addEventListener('click', async (e) => {
    const lihat = e.target.closest('[data-lihat]');
    if (lihat) { location.hash = '#/pembelian/lihat/' + lihat.dataset.lihat; return; }
    const ubah = e.target.closest('[data-ubah]');
    if (ubah) { location.hash = '#/pembelian/revisi/' + ubah.dataset.ubah; return; }
    const hapus = e.target.closest('[data-hapus]');
    if (!hapus) return;
    const r = rows.find((x) => x.id === hapus.dataset.hapus);
    if (!r || !confirm(`Hapus pembelian ${r.no_pembelian} dari ${r.supplier}?`)) return;
    try {
      const lama = await mutasiRef('pembelian', r.id);
      if (lama.ada) {
        const delta = {};
        Object.entries(lama.peta).forEach(([bid, q]) => { delta[bid] = -q; });
        const minus = yangAkanMinus(await muatBarang(false), delta);
        if (minus.length && !confirm('Stok akan menjadi minus untuk:\n- ' + minus.join('\n- ') + '\n\nTetap hapus pembelian ini?')) return;
        await sinkronMutasi('pembelian', r.id, []);
      }
      const { error } = await db.from('pembelian').delete().eq('id', r.id);
      if (error) throw error;
      toast(lama.ada ? 'Pembelian dihapus, stok dikembalikan' : 'Pembelian dihapus');
      muat();
    } catch (er) {
      toast('Gagal menghapus: ' + pesanError(er));
    }
  });
  document.getElementById('cariBeli').addEventListener('input', gambar);
  ['beliDari', 'beliSampai', 'beliSupplier'].forEach((i) => document.getElementById(i).addEventListener('change', gambar));
  document.getElementById('beliReset').addEventListener('click', () => {
    ['beliDari', 'beliSampai', 'beliSupplier'].forEach((i) => { document.getElementById(i).value = ''; });
    gambar();
  });
  muat();
}

async function viewPembelianLihat(id) {
  content.innerHTML = `<p><a href="#/pembelian">&larr; Kembali ke daftar pembelian</a></p><div id="detailBeli" class="muted">Memuat...</div>`;
  const box = document.getElementById('detailBeli');
  const { data: r, error } = await db.from('pembelian').select('*').eq('id', id).maybeSingle();
  if (error) return tampilkanError(box, error);
  if (!r) { box.textContent = 'Data pembelian tidak ditemukan.'; return; }
  const items = Array.isArray(r.items) ? r.items : [];

  box.className = '';
  box.innerHTML = `
    <h1>Pembelian ${esc(r.no_pembelian)}</h1>
    <div class="card">
      <div class="info-grid">
        <div><span>No pembelian</span>${esc(r.no_pembelian)}</div>
        <div><span>Tanggal</span>${tglIndo(r.tanggal)}</div>
        <div><span>Supplier</span>${esc(r.supplier)}</div>
        <div><span>Catatan</span>${esc(r.catatan || '-')}</div>
      </div>
      <div class="tablewrap"><table>
        <thead><tr><th>No</th><th>Nama barang</th><th class="num">Qty</th><th class="num">Harga</th><th class="num">Subtotal</th></tr></thead>
        <tbody>${items.map((it, i) => `<tr><td>${i + 1}</td><td>${esc(it.nama)}</td>
          <td class="num">${Number(it.qty)}</td><td class="num">${rupiah(it.harga)}</td>
          <td class="num">${rupiah(Number(it.qty) * Number(it.harga))}</td></tr>`).join('')}</tbody></table></div>
      <div class="total-baris"><span class="muted">Total</span><b>${rupiah(r.total)}</b></div>
      <div class="row">
        <a class="btn" href="#/pembelian/revisi/${esc(r.id)}">Revisi</a>
        <a class="btn ghost" href="#/pembelian">Kembali</a>
      </div>
    </div>`;
}

async function noPembelianBaru(tanggal) {
  const prefix = 'PB-' + tanggal.replace(/-/g, '') + '-';
  const { data } = await db.from('pembelian').select('no_pembelian')
    .like('no_pembelian', prefix + '%').order('no_pembelian', { ascending: false }).limit(1);
  const terakhir = data && data[0] ? Number(String(data[0].no_pembelian).slice(prefix.length)) || 0 : 0;
  return prefix + String(terakhir + 1).padStart(3, '0');
}

async function viewPembelianForm(id) {
  content.innerHTML = `<p><a href="#/pembelian">&larr; Kembali ke daftar pembelian</a></p><div id="formBeliBox" class="muted">Memuat...</div>`;
  const box = document.getElementById('formBeliBox');

  let data = null;
  if (id) {
    const res = await db.from('pembelian').select('*').eq('id', id).maybeSingle();
    if (res.error) return tampilkanError(box, res.error);
    if (!res.data) { box.textContent = 'Data pembelian tidak ditemukan.'; return; }
    data = res.data;
  }
  let barang = [];
  try { barang = await muatBarang(false); } catch (e) { return tampilkanError(box, e); }
  const sup = await db.from('pembelian').select('supplier').limit(500);
  const daftarSupplier = [...new Set((sup.data || []).map((x) => x.supplier).filter(Boolean))].sort();

  KOMBO.supplier = { daftar: () => daftarSupplier, teks: (x) => x, bebas: true };
  KOMBO.barang = { daftar: () => barang, teks: (b) => b.nama, baris: barisBarang, bebas: true, lebarMin: 300 };

  let items = data && Array.isArray(data.items) && data.items.length
    ? data.items.map((x) => ({ nama: x.nama, qty: x.qty, harga: x.harga }))
    : [{ nama: '', qty: 1, harga: 0 }];

  const baris = (i, it) => `<tr data-i="${i}">
    <td><input data-f="nama" data-kombo="barang" autocomplete="off" value="${esc(it.nama)}" placeholder="Pilih atau ketik nama barang"><span class="badge baru" data-baru ${it.nama && !cariBarang(barang, it.nama) ? '' : 'hidden'}>baru</span></td>
    <td><input data-f="qty" type="number" min="1" step="1" inputmode="numeric" value="${esc(it.qty)}"></td>
    <td><input data-f="harga" type="number" min="0" step="500" inputmode="numeric" value="${esc(it.harga)}"></td>
    <td class="num sub">${rupiah(Number(it.qty) * Number(it.harga))}</td>
    <td><button type="button" class="btn danger small" data-hapus-item="${i}" title="Hapus baris">✕</button></td></tr>`;

  box.className = '';
  box.innerHTML = `
    <h1>${data ? 'Revisi pembelian' : 'Tambah transaksi pembelian'}</h1>
    <div class="card">
      <form id="formBeli" autocomplete="off">
        <div class="grid">
          <label>No pembelian<input id="noBeli" value="${esc(data ? data.no_pembelian : '')}" placeholder="Dibuat otomatis saat disimpan" readonly></label>
          <label>Tanggal<input type="date" name="tanggal" required value="${esc(data ? data.tanggal : hariIni())}"></label>
          <label class="full">Supplier<input name="supplier" data-kombo="supplier" autocomplete="off" required placeholder="Nama supplier / toko tempat membeli" value="${esc(data ? data.supplier : '')}"></label>
        </div>

        <h3 style="margin:18px 0 8px;font-size:.95rem">Barang yang dibeli</h3>
        <div class="tablewrap"><table class="tbl-item">
          <thead><tr><th>Nama barang</th><th>Qty</th><th>Harga satuan (Rp)</th><th class="num">Subtotal</th><th></th></tr></thead>
          <tbody id="itemBody">${items.map((it, i) => baris(i, it)).join('')}</tbody>
        </table></div>
        <div class="row" style="margin-top:10px"><button type="button" class="btn ghost small" id="btnTambahItem">+ Tambah barang</button></div>

        <label style="margin-top:14px">Catatan<textarea name="catatan" rows="2">${esc(data ? data.catatan || '' : '')}</textarea></label>
        <div class="total-baris"><span class="muted">Total</span><b id="totalBeli">${rupiah(hitungTotal(items))}</b></div>

        <div class="error" id="beliError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="beliSimpan">${data ? 'Simpan revisi' : 'Simpan'}</button>
          <a class="btn ghost" href="#/pembelian">Batal</a>
        </div>
      </form>
    </div>`;

  const form = document.getElementById('formBeli');
  const body = document.getElementById('itemBody');
  const err = document.getElementById('beliError');
  const segarkanTotal = () => { document.getElementById('totalBeli').textContent = rupiah(hitungTotal(items)); };
  const gambarUlang = () => { body.innerHTML = items.map((it, i) => baris(i, it)).join(''); segarkanTotal(); };

  body.addEventListener('input', (e) => {
    const tr = e.target.closest('tr[data-i]');
    if (!tr || !e.target.dataset.f) return;
    const it = items[Number(tr.dataset.i)];
    it[e.target.dataset.f] = e.target.value;
    if (e.target.dataset.f === 'nama') {
      const ada = cariBarang(barang, e.target.value);
      tr.querySelector('[data-baru]').hidden = !e.target.value.trim() || !!ada;
      if (ada && !Number(it.harga)) { // isi otomatis dengan harga beli terakhir
        it.harga = Number(ada.harga_beli) || 0;
        tr.querySelector('input[data-f="harga"]').value = it.harga;
      }
    }
    tr.querySelector('.sub').textContent = rupiah(Number(it.qty) * Number(it.harga));
    segarkanTotal();
  });
  body.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hapus-item]');
    if (!b) return;
    items.splice(Number(b.dataset.hapusItem), 1);
    if (!items.length) items.push({ nama: '', qty: 1, harga: 0 });
    gambarUlang();
  });
  document.getElementById('btnTambahItem').addEventListener('click', () => {
    items.push({ nama: '', qty: 1, harga: 0 });
    gambarUlang();
    const input = body.querySelector('tr:last-child input[data-f="nama"]');
    if (input) input.focus();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const btn = document.getElementById('beliSimpan');
    btn.disabled = true;
    try {
      const bersih = items
        .map((it) => ({ nama: String(it.nama || '').trim(), qty: Number(it.qty), harga: Number(it.harga || 0) }))
        .filter((it) => it.nama);
      if (!bersih.length) throw new Error('Isi minimal satu barang.');
      if (bersih.some((it) => !(it.qty > 0) || !(it.harga >= 0))) {
        throw new Error('Qty harus lebih dari 0 dan harga tidak boleh negatif.');
      }
      const payload = {
        tanggal: form.tanggal.value,
        supplier: form.supplier.value.trim(),
        items: bersih,
        total: hitungTotal(bersih),
        catatan: form.catatan.value.trim() || null
      };

      // --- Hitung dampak ke stok
      const semuaBarang = await muatBarang(false);
      let lama = { peta: {}, ada: false };
      let catatStok = true;
      if (data) {
        lama = await mutasiRef('pembelian', data.id);
        if (!lama.ada) {
          catatStok = confirm('Pembelian lama ini belum tercatat di stok.\n\nTambahkan barang pembelian ini ke stok sekarang?\n\nOK = tambahkan ke stok\nBatal = simpan revisi saja, stok tidak diubah');
        }
      }
      if (catatStok) {
        const baru = {};
        bersih.forEach((it) => {
          const b = cariBarang(semuaBarang, it.nama);
          if (b) baru[b.id] = (baru[b.id] || 0) + it.qty;
        });
        const delta = {};
        Object.keys({ ...baru, ...lama.peta }).forEach((bid) => { delta[bid] = (baru[bid] || 0) - (lama.peta[bid] || 0); });
        const minus = yangAkanMinus(semuaBarang, delta);
        if (minus.length && !confirm('Stok akan menjadi minus untuk:\n- ' + minus.join('\n- ') + '\n\nTetap simpan revisi?')) {
          btn.disabled = false;
          return;
        }
      }

      // --- Barang baru dibuat otomatis
      if (catatStok) {
        for (const it of bersih) {
          if (cariBarang(semuaBarang, it.nama)) continue;
          const ins = await db.from('barang').insert({ nama: it.nama, harga_beli: it.harga }).select('*').single();
          if (ins.error) throw ins.error;
          semuaBarang.push(ins.data);
        }
      }

      // --- Simpan pembelian
      let pid = data ? data.id : null;
      let noBeli = data ? data.no_pembelian : null;
      if (data) {
        const { error } = await db.from('pembelian').update(payload).eq('id', data.id);
        if (error) throw error;
      } else {
        for (let coba = 0; coba < 2; coba++) {
          noBeli = await noPembelianBaru(payload.tanggal);
          const r = await db.from('pembelian').insert({ ...payload, no_pembelian: noBeli }).select('id').single();
          if (!r.error) { pid = r.data.id; break; }
          if (r.error.code !== '23505' || coba === 1) throw r.error; // nomor bentrok: coba sekali lagi
        }
      }

      // --- Catat stok masuk dan perbarui harga beli terakhir
      if (catatStok) {
        await sinkronMutasi('pembelian', pid, bersih.map((it) => ({
          tanggal: payload.tanggal,
          barang_id: cariBarang(semuaBarang, it.nama).id,
          jenis: 'pembelian',
          qty: it.qty,
          keterangan: `Pembelian ${noBeli} - ${payload.supplier}`
        })));
        const hargaTerakhir = {};
        bersih.forEach((it) => { hargaTerakhir[cariBarang(semuaBarang, it.nama).id] = it.harga; });
        for (const [bid, harga] of Object.entries(hargaTerakhir)) {
          const b = semuaBarang.find((x) => x.id === bid);
          if (Number(b.harga_beli) !== harga) {
            const u = await db.from('barang').update({ harga_beli: harga }).eq('id', bid);
            if (u.error) throw u.error;
          }
        }
      }
      toast(data ? 'Revisi tersimpan' : 'Pembelian tersimpan, stok bertambah');
      location.hash = '#/pembelian';
    } catch (er) {
      err.textContent = 'Gagal menyimpan: ' + pesanError(er);
      err.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });
}

/* =====================================================
   STOK
   ===================================================== */
const JENIS_MUTASI = { awal: 'Stok awal', pembelian: 'Pembelian', servis: 'Servis', penyesuaian: 'Penyesuaian' };

async function muatBarang(aktifSaja = true) {
  let q = db.from('barang').select('*').order('nama');
  if (aktifSaja) q = q.eq('aktif', true);
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
}

const cariBarang = (daftar, nama) => {
  const k = String(nama || '').trim().toLowerCase();
  return k ? daftar.find((b) => b.nama.toLowerCase() === k) : undefined;
};

const stokRendah = (b) => Number(b.stok) <= Number(b.stok_min);

// Ganti semua catatan stok milik satu transaksi dengan yang baru (aman diulang)
async function sinkronMutasi(refTipe, refId, baris) {
  const del = await db.from('mutasi_stok').delete().eq('ref_tipe', refTipe).eq('ref_id', refId);
  if (del.error) throw del.error;
  if (baris.length) {
    const ins = await db.from('mutasi_stok').insert(baris.map((b) => ({ ...b, ref_tipe: refTipe, ref_id: refId })));
    if (ins.error) throw ins.error;
  }
}

// Jumlah per barang yang saat ini tercatat untuk satu transaksi
async function mutasiRef(refTipe, refId) {
  const { data, error } = await db.from('mutasi_stok').select('barang_id,qty')
    .eq('ref_tipe', refTipe).eq('ref_id', refId);
  if (error) throw error;
  const peta = {};
  (data || []).forEach((r) => { peta[r.barang_id] = (peta[r.barang_id] || 0) + Number(r.qty); });
  return { peta, ada: (data || []).length > 0 };
}

// Barang yang stoknya akan minus bila perubahan (delta per barang_id) diterapkan
function yangAkanMinus(daftar, delta) {
  return Object.entries(delta).map(([id, d]) => {
    const b = daftar.find((x) => x.id === id);
    if (!b || !(d < 0)) return null;
    const sisa = Number(b.stok) + d;
    return sisa < 0 ? `${b.nama} (stok jadi ${sisa})` : null;
  }).filter(Boolean);
}

/* ---------- Stok > Daftar barang ---------- */
async function viewStokDaftar() {
  content.innerHTML = `
    <h1>Stok</h1>
    ${subTabs('daftar', 'stok')}
    <div class="card">
      <div class="blok-judul">
        <h2 style="margin:0">Daftar barang</h2>
        <button class="btn small" type="button" id="btnBarangBaru">+ Barang baru</button>
      </div>
      <p class="muted" style="margin-top:0">Stok bertambah otomatis dari menu Pembelian dan berkurang dari sparepart yang dipakai di Servis.</p>

      <form id="formBarang" class="form-inline" hidden autocomplete="off">
        <div class="grid">
          <label>Nama barang<input name="nama" required placeholder="contoh: LCD Samsung A12"></label>
          <label>Kategori<input name="kategori" data-kombo="kategori" autocomplete="off" placeholder="contoh: LCD, Baterai"></label>
          <label>Satuan<input name="satuan" required value="pcs"></label>
          <label>Stok minimum<input name="stok_min" type="number" min="0" step="1" inputmode="numeric" value="0"></label>
          <label>Harga beli (Rp)<input name="harga_beli" type="number" min="0" step="500" inputmode="numeric" value="0"></label>
          <label>Harga jual (Rp)<input name="harga_jual" type="number" min="0" step="500" inputmode="numeric" value="0"></label>
          <label data-awal>Stok awal<input name="stok_awal" type="number" min="0" step="1" inputmode="numeric" value="0"></label>
          <label class="cekitem" style="align-self:end"><input type="checkbox" name="aktif" checked> Aktif</label>
        </div>
        <p class="muted" id="infoStokEdit" hidden style="margin:8px 0 0">Jumlah stok tidak diubah di sini. Gunakan Pembelian, Servis, atau Penyesuaian stok.</p>
        <div class="error" id="barangError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="barangSimpan">Simpan</button>
          <button class="btn ghost" type="button" id="barangBatal">Batal</button>
        </div>
      </form>

      ${barTabel({
        idCari: 'cariBarang', placeholder: 'Cari kode, nama, atau kategori',
        namaKolom: ['Kode', 'Nama barang', 'Kategori', 'Stok', 'Min', 'Harga beli', 'Harga jual'],
        filterHtml: `<label class="cekitem"><input type="checkbox" id="hanyaRendah"> Stok hampir habis saja</label>
          <label>Kategori <select id="filterKategori"><option value="">Semua</option></select></label>
          <label>Status <select id="filterAktif"><option value="">Semua</option><option value="1">Aktif</option><option value="0">Nonaktif</option></select></label>`
      })}
      <div id="listBarang" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formBarang');
  const box = document.getElementById('listBarang');
  const err = document.getElementById('barangError');
  let rows = [];
  let editId = null;

  const tutupForm = () => { form.hidden = true; editId = null; err.hidden = true; };
  const bukaForm = (b) => {
    editId = b ? b.id : null;
    form.reset();
    form.nama.value = b ? b.nama : '';
    form.kategori.value = b ? (b.kategori || '') : '';
    form.satuan.value = b ? b.satuan : 'pcs';
    form.stok_min.value = b ? b.stok_min : 0;
    form.harga_beli.value = b ? b.harga_beli : 0;
    form.harga_jual.value = b ? b.harga_jual : 0;
    form.aktif.checked = b ? !!b.aktif : true;
    form.querySelector('[data-awal]').hidden = !!b;
    document.getElementById('infoStokEdit').hidden = !b;
    err.hidden = true;
    form.hidden = false;
    form.nama.focus();
  };
  document.getElementById('btnBarangBaru').addEventListener('click', () => bukaForm(null));
  document.getElementById('barangBatal').addEventListener('click', tutupForm);

  const qtyTeks = (b) => `<span class="${b.aktif && stokRendah(b) ? 'stok-rendah' : 'qty-biru'}">${Number(b.stok)} ${esc(String(b.satuan).toUpperCase())}</span>${b.aktif && stokRendah(b) ? '<br><span class="hint">hampir habis</span>' : ''}`;
  const tbl = tabelRef(box, {
    urutAwal: 0, arahAwal: 'asc',
    kolom: [
      { t: 'Kode', sort: (b) => b.kode || '', sel: (b) => kodeTeks(b.kode) },
      { t: 'Nama barang', sort: (b) => b.nama.toLowerCase(), kelas: 'rata-kiri', sel: (b) => `${esc(b.nama)}${b.aktif ? '' : ' <span class="badge batal">Nonaktif</span>'}` },
      { t: 'Kategori', sort: (b) => (b.kategori || '').toLowerCase(), sel: (b) => esc(b.kategori || '-') },
      { t: 'Stok', num: true, sort: (b) => Number(b.stok), sel: qtyTeks },
      { t: 'Min', num: true, sort: (b) => Number(b.stok_min), sel: (b) => Number(b.stok_min) },
      { t: 'Harga beli', num: true, sort: (b) => Number(b.harga_beli), sel: (b) => rupiah(b.harga_beli) },
      { t: 'Harga jual', num: true, sort: (b) => Number(b.harga_jual), sel: (b) => rupiah(b.harga_jual) }
    ],
    aksi: (b) => aksiIkon(b.id),
    kosong: '<p class="muted">Tidak ada barang yang cocok. Klik "+ Barang baru", atau barang akan dibuat otomatis saat input Pembelian.</p>'
  });
  pasangBarTabel(tbl, 'daftar-barang');

  function gambar() {
    const kata = document.getElementById('cariBarang').value.trim().toLowerCase();
    const rendah = document.getElementById('hanyaRendah').checked;
    const kat = document.getElementById('filterKategori').value;
    const akt = document.getElementById('filterAktif').value;
    const tampil = rows.filter((b) => {
      if (rendah && !(b.aktif && stokRendah(b))) return false;
      if (kat && (b.kategori || '') !== kat) return false;
      if (akt && String(b.aktif ? 1 : 0) !== akt) return false;
      return !kata || b.nama.toLowerCase().includes(kata) || String(b.kategori || '').toLowerCase().includes(kata)
        || String(b.kode || '').toLowerCase().includes(kata);
    });
    tbl.gambar(tampil);
  }

  async function muat() {
    try { rows = await muatBarang(false); } catch (e) { return tampilkanError(box, e); }
    const kategori = [...new Set(rows.map((b) => b.kategori).filter(Boolean))].sort();
    KOMBO.kategori = { daftar: () => kategori, teks: (x) => x, bebas: true };
    const fk = document.getElementById('filterKategori'), pilih = fk.value;
    fk.innerHTML = '<option value="">Semua</option>' + kategori.map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join('');
    fk.value = pilih;
    gambar();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const nama = form.nama.value.trim();
    if (!nama) { err.textContent = 'Nama barang wajib diisi.'; err.hidden = false; return; }
    const payload = {
      nama,
      kategori: form.kategori.value.trim() || null,
      satuan: form.satuan.value.trim() || 'pcs',
      stok_min: Math.max(0, parseInt(form.stok_min.value, 10) || 0),
      harga_beli: Math.max(0, Number(form.harga_beli.value) || 0),
      harga_jual: Math.max(0, Number(form.harga_jual.value) || 0),
      aktif: form.aktif.checked
    };
    const btn = document.getElementById('barangSimpan');
    btn.disabled = true;
    try {
      if (editId) {
        const { error } = await db.from('barang').update(payload).eq('id', editId);
        if (error) throw error;
      } else {
        const ins = await db.from('barang').insert(payload).select('id').single();
        if (ins.error) throw ins.error;
        const awal = Math.max(0, parseInt(form.stok_awal.value, 10) || 0);
        if (awal > 0) {
          const m = await db.from('mutasi_stok').insert({
            tanggal: hariIni(), barang_id: ins.data.id, jenis: 'awal', qty: awal, keterangan: 'Stok awal'
          });
          if (m.error) throw m.error;
        }
      }
      toast('Barang tersimpan');
      tutupForm();
      muat();
    } catch (er) {
      err.textContent = er && er.code === '23505'
        ? 'Nama barang sudah ada di daftar.'
        : 'Gagal menyimpan: ' + pesanError(er);
      err.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });

  box.addEventListener('click', async (e) => {
    const lihat = e.target.closest('[data-lihat]');
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    if (lihat) {
      const b = rows.find((x) => x.id === lihat.dataset.lihat);
      if (!b) return;
      modalDetail('Detail barang', [
        ['Kode', esc(b.kode || '-')], ['Nama barang', esc(b.nama)], ['Kategori', esc(b.kategori || '-')],
        ['Stok', `${Number(b.stok)} ${esc(b.satuan)}`], ['Stok minimum', Number(b.stok_min)],
        ['Harga beli', rupiah(b.harga_beli)], ['Harga jual', rupiah(b.harga_jual)],
        ['Status', b.aktif ? 'Aktif' : 'Nonaktif']]);
      return;
    }
    if (ubah) { bukaForm(rows.find((x) => x.id === ubah.dataset.ubah)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    if (hapus) {
      const b = rows.find((x) => x.id === hapus.dataset.hapus);
      if (!b || !confirm(`Hapus barang ${b.nama}?`)) return;
      const { error } = await db.from('barang').delete().eq('id', b.id);
      if (error) {
        return toast(error.code === '23503'
          ? 'Barang sudah punya riwayat stok, jadi tidak bisa dihapus. Nonaktifkan saja lewat Ubah.'
          : 'Gagal menghapus: ' + pesanError(error));
      }
      toast('Barang dihapus');
      muat();
    }
  });
  ['cariBarang'].forEach((i) => document.getElementById(i).addEventListener('input', gambar));
  ['hanyaRendah', 'filterKategori', 'filterAktif'].forEach((i) => document.getElementById(i).addEventListener('change', gambar));
  muat();
}

/* ---------- Stok > Riwayat stok ---------- */
async function viewStokRiwayat() {
  content.innerHTML = `
    <h1>Stok</h1>
    ${subTabs('riwayat', 'stok')}
    <div class="card">
      <div class="blok-judul"><h2 style="margin:0">Riwayat stok masuk dan keluar</h2></div>
      ${barTabel({
        idCari: 'cariRiwayat', placeholder: 'Cari kode, nama barang, atau keterangan',
        namaKolom: ['Tanggal', 'Kode', 'Nama barang', 'Jenis', 'Jumlah', 'Keterangan'],
        filterHtml: `<label>Jenis <select id="filterJenis">
          <option value="">Semua jenis</option>
          ${Object.entries(JENIS_MUTASI).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}
        </select></label>`
      })}
      <div id="listRiwayat" class="muted">Memuat...</div>
    </div>`;

  const box = document.getElementById('listRiwayat');
  let rows = [];
  let peta = {};

  const tbl = tabelRef(box, {
    urutAwal: 0, arahAwal: 'desc',
    kolom: [
      { t: 'Tanggal', sort: (r) => r.tanggal, sel: (r) => tglIndo(r.tanggal) },
      { t: 'Kode', sort: (r) => (peta[r.barang_id] || {}).kode || '', sel: (r) => kodeTeks((peta[r.barang_id] || {}).kode) },
      { t: 'Nama barang', sort: (r) => ((peta[r.barang_id] || {}).nama || '').toLowerCase(), kelas: 'rata-kiri', sel: (r) => esc(peta[r.barang_id] ? peta[r.barang_id].nama : '(barang dihapus)') },
      { t: 'Jenis', sort: (r) => JENIS_MUTASI[r.jenis] || r.jenis, sel: (r) => esc(JENIS_MUTASI[r.jenis] || r.jenis) },
      { t: 'Jumlah', num: true, sort: (r) => Number(r.qty), sel: (r) => {
        const q = Number(r.qty), b = peta[r.barang_id];
        return `<span class="${q >= 0 ? 'plus' : 'minus'}">${q > 0 ? '+' : ''}${q} ${esc(b ? String(b.satuan).toUpperCase() : '')}</span>`;
      } },
      { t: 'Keterangan', kelas: 'rata-kiri', sel: (r) => esc(r.keterangan || '-') }
    ],
    kosong: '<p class="muted">Tidak ada riwayat stok yang cocok.</p>',
    catatan: 'Menampilkan maksimal 300 catatan terbaru. Riwayat tidak bisa diubah; koreksi lewat Stok > Penyesuaian stok.'
  });
  pasangBarTabel(tbl, 'riwayat-stok');

  function gambar() {
    const kata = document.getElementById('cariRiwayat').value.trim().toLowerCase();
    const jenis = document.getElementById('filterJenis').value;
    tbl.gambar(rows.filter((r) => {
      if (jenis && r.jenis !== jenis) return false;
      if (!kata) return true;
      const b = peta[r.barang_id];
      return (b && (b.nama.toLowerCase().includes(kata) || String(b.kode || '').toLowerCase().includes(kata)))
        || String(r.keterangan || '').toLowerCase().includes(kata);
    }));
  }

  const [m, b] = await Promise.all([
    db.from('mutasi_stok').select('*')
      .order('tanggal', { ascending: false }).order('created_at', { ascending: false }).limit(300),
    db.from('barang').select('id,kode,nama,satuan')
  ]);
  if (m.error || b.error) return tampilkanError(box, m.error || b.error);
  rows = m.data || [];
  (b.data || []).forEach((x) => { peta[x.id] = x; });
  gambar();
  document.getElementById('cariRiwayat').addEventListener('input', gambar);
  document.getElementById('filterJenis').addEventListener('change', gambar);
}

/* ---------- Stok > Penyesuaian stok ---------- */
async function viewStokPenyesuaian() {
  content.innerHTML = `
    <h1>Stok</h1>
    ${subTabs('penyesuaian', 'stok')}
    <div class="card">
      <h2>Penyesuaian stok</h2>
      <p class="muted" style="margin-top:0">Pakai ini untuk mencocokkan stok di aplikasi dengan hasil hitung fisik, misalnya setelah stok opname atau ada barang rusak/hilang.</p>
      <form id="formSesuai" autocomplete="off">
        <div class="grid">
          <label class="full">Barang<select name="barang" required></select></label>
          <label>Stok di aplikasi<input id="sesSistem" readonly></label>
          <label>Stok hasil hitung fisik<input name="fisik" type="number" min="0" step="1" inputmode="numeric" required></label>
          <label>Selisih<input id="sesSelisih" readonly></label>
          <label>Catatan<input name="catatan" placeholder="contoh: stok opname Desember"></label>
        </div>
        <div class="error" id="sesError" hidden></div>
        <div class="row"><button class="btn" type="submit" id="sesSimpan">Simpan penyesuaian</button></div>
      </form>
    </div>
    <div class="card">
      <div class="blok-judul"><h2 style="margin:0">Riwayat penyesuaian</h2></div>
      ${barTabel({
        idCari: 'cariSes', placeholder: 'Cari kode, nama barang, atau catatan',
        namaKolom: ['Tanggal', 'Kode', 'Nama barang', 'Selisih', 'Catatan']
      })}
      <div id="listSes" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formSesuai');
  const err = document.getElementById('sesError');
  let barang = [];

  const pilih = () => barang.find((b) => b.id === form.barang.value);
  function segarkan() {
    const b = pilih();
    document.getElementById('sesSistem').value = b ? `${Number(b.stok)} ${b.satuan}` : '';
    const fisik = form.fisik.value;
    const el = document.getElementById('sesSelisih');
    if (!b || fisik === '') { el.value = ''; return; }
    const s = Number(fisik) - Number(b.stok);
    el.value = (s > 0 ? '+' : '') + s;
  }
  async function muat(pilihId) {
    try { barang = await muatBarang(true); } catch (e) { return tampilkanError(content, e); }
    form.barang.innerHTML = barang.length
      ? barang.map((b) => `<option value="${esc(b.id)}">${esc(b.nama)} (stok ${Number(b.stok)})</option>`).join('')
      : '<option value="">Belum ada barang</option>';
    if (pilihId) form.barang.value = pilihId;
    segarkan();
  }
  form.barang.addEventListener('change', segarkan);
  form.fisik.addEventListener('input', segarkan);

  // Riwayat penyesuaian (tabel gaya daftar)
  const boxSes = document.getElementById('listSes');
  let riwayat = [];
  const petaB = () => Object.fromEntries(barang.map((x) => [x.id, x]));
  const tblSes = tabelRef(boxSes, {
    urutAwal: 0, arahAwal: 'desc',
    kolom: [
      { t: 'Tanggal', sort: (r) => r.tanggal, sel: (r) => tglIndo(r.tanggal) },
      { t: 'Kode', sort: (r) => (petaB()[r.barang_id] || {}).kode || '', sel: (r) => kodeTeks((petaB()[r.barang_id] || {}).kode) },
      { t: 'Nama barang', kelas: 'rata-kiri', sort: (r) => ((petaB()[r.barang_id] || {}).nama || '').toLowerCase(), sel: (r) => esc((petaB()[r.barang_id] || {}).nama || '(barang dihapus)') },
      { t: 'Selisih', num: true, sort: (r) => Number(r.qty), sel: (r) => {
        const q = Number(r.qty), b = petaB()[r.barang_id];
        return `<span class="${q >= 0 ? 'plus' : 'minus'}">${q > 0 ? '+' : ''}${q} ${esc(b ? String(b.satuan).toUpperCase() : '')}</span>`;
      } },
      { t: 'Catatan', kelas: 'rata-kiri', sel: (r) => esc(r.keterangan || '-') }
    ],
    kosong: '<p class="muted">Belum ada penyesuaian stok.</p>'
  });
  pasangBarTabel(tblSes, 'riwayat-penyesuaian');
  function gambarSes() {
    const kata = document.getElementById('cariSes').value.trim().toLowerCase();
    const pb = petaB();
    tblSes.gambar(riwayat.filter((r) => {
      if (!kata) return true;
      const b = pb[r.barang_id];
      return (b && (b.nama.toLowerCase().includes(kata) || String(b.kode || '').toLowerCase().includes(kata)))
        || String(r.keterangan || '').toLowerCase().includes(kata);
    }));
  }
  async function muatRiwayat() {
    const { data, error } = await db.from('mutasi_stok').select('*').eq('jenis', 'penyesuaian')
      .order('tanggal', { ascending: false }).order('created_at', { ascending: false }).limit(300);
    if (error) return tampilkanError(boxSes, error);
    riwayat = data || [];
    gambarSes();
  }
  document.getElementById('cariSes').addEventListener('input', gambarSes);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const b = pilih();
    if (!b) { err.textContent = 'Pilih barang terlebih dahulu.'; err.hidden = false; return; }
    const fisik = parseInt(form.fisik.value, 10);
    if (!Number.isInteger(fisik) || fisik < 0) { err.textContent = 'Stok hasil hitung harus bilangan bulat 0 atau lebih.'; err.hidden = false; return; }
    const selisih = fisik - Number(b.stok);
    if (selisih === 0) { err.textContent = 'Stok fisik sama dengan stok di aplikasi, tidak ada yang perlu disesuaikan.'; err.hidden = false; return; }
    const btn = document.getElementById('sesSimpan');
    btn.disabled = true;
    const { error } = await db.from('mutasi_stok').insert({
      tanggal: hariIni(), barang_id: b.id, jenis: 'penyesuaian', qty: selisih,
      keterangan: form.catatan.value.trim() || 'Penyesuaian stok'
    });
    btn.disabled = false;
    if (error) { err.textContent = 'Gagal menyimpan: ' + pesanError(error); err.hidden = false; return; }
    toast(`Stok ${b.nama} disesuaikan menjadi ${fisik}`);
    form.fisik.value = '';
    form.catatan.value = '';
    await muat(b.id);
    muatRiwayat();
  });

  muat().then(muatRiwayat);
}


/* =====================================================
   LAPORAN
   ===================================================== */
let PERIODE = null;
const periodeAktif = () => {
  if (!PERIODE) { const h = hariIni(); PERIODE = { dari: h.slice(0, 8) + '01', sampai: h }; }
  return PERIODE;
};
function presetPeriode(kunci) {
  const h = hariIni();
  const y = Number(h.slice(0, 4)), m = Number(h.slice(5, 7));
  const pad = (n) => String(n).padStart(2, '0');
  if (kunci === 'hari') return { dari: h, sampai: h };
  if (kunci === 'bulan') return { dari: `${y}-${pad(m)}-01`, sampai: h };
  if (kunci === 'lalu') {
    const pm = m === 1 ? 12 : m - 1, py = m === 1 ? y - 1 : y;
    return { dari: `${py}-${pad(pm)}-01`, sampai: `${py}-${pad(pm)}-${pad(new Date(py, pm, 0).getDate())}` };
  }
  return { dari: `${y}-01-01`, sampai: h };
}

function unduhCsv(nama, judulKolom, baris) {
  const sel = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const isi = [judulKolom, ...baris].map((r) => r.map(sel).join(',')).join('\r\n');
  const blob = new Blob(['﻿' + isi], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${nama}-${hariIni()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const kotakRingkas = (judul, nilai, kelas = '') => `<div><span>${judul}</span><b class="${kelas}">${nilai}</b></div>`;

// Kerangka umum: tab, filter periode, area hasil. `muat(periode)` mengisi #hasilLaporan.
function kerangkaLaporan(aktif, judul, { periode = true, muat }) {
  content.innerHTML = `
    <h1 class="judul-halaman">Laporan</h1>
    ${subTabs(aktif, 'laporan')}
    <div class="card">
      <div class="blok-judul"><h2 style="margin:0">${judul}</h2>
        <button class="btn ghost small" type="button" id="btnCsv" hidden>Unduh CSV</button></div>
      ${periode ? `
      <div class="periode">
        <div class="chips">
          <button type="button" class="btn ghost small" data-p="hari">Hari ini</button>
          <button type="button" class="btn ghost small" data-p="bulan">Bulan ini</button>
          <button type="button" class="btn ghost small" data-p="lalu">Bulan lalu</button>
          <button type="button" class="btn ghost small" data-p="tahun">Tahun ini</button>
        </div>
        <label>Dari<input type="date" id="pDari"></label>
        <label>Sampai<input type="date" id="pSampai"></label>
      </div>` : ''}
      <div id="hasilLaporan" class="muted" style="margin-top:14px">Memuat...</div>
    </div>`;
  const csv = document.getElementById('btnCsv');
  let dataCsv = null;
  csv.addEventListener('click', () => { if (dataCsv) unduhCsv(dataCsv.nama, dataCsv.kolom, dataCsv.baris); });
  const api = {
    box: document.getElementById('hasilLaporan'),
    csv(nama, kolom, baris) { dataCsv = { nama, kolom, baris }; csv.hidden = !baris.length; }
  };
  const jalankan = async () => {
    api.box.className = 'muted';
    api.box.textContent = 'Memuat...';
    csv.hidden = true;
    try { await muat(periodeAktif(), api); } catch (e) { tampilkanError(api.box, e); }
  };
  if (periode) {
    const dari = document.getElementById('pDari'), sampai = document.getElementById('pSampai');
    const isiInput = () => { dari.value = periodeAktif().dari; sampai.value = periodeAktif().sampai; };
    isiInput();
    content.querySelector('.chips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-p]');
      if (!b) return;
      PERIODE = presetPeriode(b.dataset.p);
      isiInput();
      jalankan();
    });
    const ubah = () => {
      if (!dari.value || !sampai.value) return;
      if (dari.value > sampai.value) return toast('Tanggal "Dari" tidak boleh setelah "Sampai"');
      PERIODE = { dari: dari.value, sampai: sampai.value };
      jalankan();
    };
    dari.addEventListener('change', ubah);
    sampai.addEventListener('change', ubah);
  }
  jalankan();
}

const teksPeriode = (p) => `${tglIndo(p.dari)} - ${tglIndo(p.sampai)}`;

async function ambilServisLaporan(p) {
  const { data, error } = await db.from('servis')
    .select('id,tanggal_masuk,nama_customer,merk_hp,tipe_hp,kerusakan,jenis_kerusakan,biaya,hpp,ongkir,profit,teknisi,bagian_teknisi,tanggal_cancel')
    .gte('tanggal_masuk', p.dari).lte('tanggal_masuk', p.sampai)
    .order('tanggal_masuk', { ascending: true }).limit(5000);
  if (error) throw error;
  const semua = data || [];
  return { aktif: semua.filter((r) => !r.tanggal_cancel), batal: semua.filter((r) => r.tanggal_cancel).length };
}
const jumlahF = (rows, f) => rows.reduce((t, r) => t + Number(r[f] || 0), 0);

function viewLaporan(param) {
  if (param === 'servis') return laporanServis();
  if (param === 'kerusakan') return laporanKerusakan();
  if (param === 'pembelian') return laporanPembelian();
  if (param === 'pengeluaran') return laporanPengeluaran();
  if (param === 'stok') return laporanStok();
  if (param === 'teknisi') return laporanTeknisi();
  return laporanRingkasan();
}

/* ---------- Ringkasan laba ---------- */
function laporanRingkasan() {
  kerangkaLaporan('ringkasan', 'Ringkasan laba', {
    async muat(p, api) {
      const [sv, pb, pk] = await Promise.all([
        ambilServisLaporan(p),
        db.from('pembelian').select('total').gte('tanggal', p.dari).lte('tanggal', p.sampai).limit(5000),
        db.from('pengeluaran').select('jumlah').gte('tanggal', p.dari).lte('tanggal', p.sampai).limit(5000)
      ]);
      if (pb.error) throw pb.error;
      if (pk.error) throw pk.error;
      const keluar = jumlahF(pk.data || [], 'jumlah');
      const r = sv.aktif;
      const omzet = jumlahF(r, 'biaya'), hpp = jumlahF(r, 'hpp'), ongkir = jumlahF(r, 'ongkir');
      const profit = jumlahF(r, 'profit'), bagian = jumlahF(r, 'bagian_teknisi');
      const beli = jumlahF(pb.data || [], 'total');
      const perHari = {};
      r.forEach((x) => {
        const h = perHari[x.tanggal_masuk] || (perHari[x.tanggal_masuk] = { n: 0, omzet: 0, profit: 0 });
        h.n += 1; h.omzet += Number(x.biaya || 0); h.profit += Number(x.profit || 0);
      });
      const hari = Object.keys(perHari).sort();
      api.box.className = '';
      api.box.innerHTML = `
        <p class="muted" style="margin:0">Periode ${esc(teksPeriode(p))}. Servis dihitung berdasarkan tanggal masuk; yang dibatalkan tidak dihitung${sv.batal ? ` (${sv.batal} dibatalkan)` : ''}.</p>
        <div class="ringkas">
          ${kotakRingkas('Jumlah servis', r.length)}
          ${kotakRingkas('Omzet (biaya servis)', rupiah(omzet))}
          ${kotakRingkas('HPP sparepart', rupiah(hpp))}
          ${kotakRingkas('Ongkir', rupiah(ongkir))}
          ${kotakRingkas('Profit', rupiah(profit))}
          ${kotakRingkas('Bagian teknisi', rupiah(bagian))}
          ${kotakRingkas('Laba toko', rupiah(profit - bagian), profit - bagian < 0 ? 'stok-rendah' : '')}
          ${kotakRingkas('Pengeluaran operasional', rupiah(keluar))}
          ${kotakRingkas('Laba bersih (laba toko - pengeluaran)', rupiah(profit - bagian - keluar), profit - bagian - keluar < 0 ? 'stok-rendah' : '')}
          ${kotakRingkas('Pembelian barang (info)', rupiah(beli))}
        </div>
        ${hari.length ? `<div class="tablewrap"><table>
          <thead><tr><th>Tanggal</th><th class="num">Servis</th><th class="num">Omzet</th><th class="num">Profit</th></tr></thead>
          <tbody>${hari.map((h) => `<tr><td>${tglIndo(h)}</td><td class="num">${perHari[h].n}</td><td class="num">${rupiah(perHari[h].omzet)}</td><td class="num">${rupiah(perHari[h].profit)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th>Total</th><th class="num">${r.length}</th><th class="num">${rupiah(omzet)}</th><th class="num">${rupiah(profit)}</th></tr></tfoot>
        </table></div>` : '<p class="muted">Tidak ada servis pada periode ini.</p>'}`;
      api.csv('ringkasan-harian', ['Tanggal', 'Servis', 'Omzet', 'Profit'],
        hari.map((h) => [h, perHari[h].n, perHari[h].omzet, perHari[h].profit]));
    }
  });
}

/* ---------- Laporan servis ---------- */
function laporanServis() {
  kerangkaLaporan('servis', 'Laporan servis', {
    async muat(p, api) {
      const sv = await ambilServisLaporan(p);
      const r = sv.aktif;
      api.box.className = '';
      api.box.innerHTML = r.length ? `
        <div class="tablewrap"><table>
          <thead><tr><th>Tanggal</th><th>Customer</th><th>HP</th><th class="num">Biaya</th><th class="num">HPP</th><th class="num">Ongkir</th><th class="num">Profit</th><th>Teknisi</th><th class="num">Bagian</th></tr></thead>
          <tbody>${r.map((x) => `<tr><td>${tglIndo(x.tanggal_masuk)}</td><td>${esc(x.nama_customer)}</td><td>${esc(namaHp(x))}<br><span class="muted">${esc(x.kerusakan)}</span></td>
            <td class="num">${rupiah(x.biaya)}</td><td class="num">${rupiah(x.hpp)}</td><td class="num">${rupiah(x.ongkir)}</td><td class="num">${rupiah(x.profit)}</td>
            <td>${esc(x.teknisi || '-')}</td><td class="num">${rupiah(x.bagian_teknisi)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th colspan="3">Total (${r.length} servis)</th><th class="num">${rupiah(jumlahF(r, 'biaya'))}</th><th class="num">${rupiah(jumlahF(r, 'hpp'))}</th><th class="num">${rupiah(jumlahF(r, 'ongkir'))}</th><th class="num">${rupiah(jumlahF(r, 'profit'))}</th><th></th><th class="num">${rupiah(jumlahF(r, 'bagian_teknisi'))}</th></tr></tfoot>
        </table></div>
        <p class="muted" style="margin:8px 0 0">Periode ${esc(teksPeriode(p))}${sv.batal ? `. ${sv.batal} servis dibatalkan tidak ditampilkan.` : '.'}</p>`
        : '<p class="muted">Tidak ada servis pada periode ini.</p>';
      api.csv('laporan-servis', ['Tanggal', 'Customer', 'HP', 'Kerusakan', 'Biaya', 'HPP', 'Ongkir', 'Profit', 'Teknisi', 'Bagian teknisi'],
        r.map((x) => [x.tanggal_masuk, x.nama_customer, namaHp(x), x.kerusakan, x.biaya, x.hpp, x.ongkir, x.profit, x.teknisi || '', x.bagian_teknisi]));
    }
  });
}

/* ---------- Laporan kerusakan ---------- */
function laporanKerusakan() {
  kerangkaLaporan('kerusakan', 'Kerusakan yang sering diservis', {
    async muat(p, api) {
      const sv = await ambilServisLaporan(p);
      const r = sv.aktif;
      const hitung = Object.fromEntries(JENIS_KERUSAKAN.map((j) => [j, 0]));
      const perTipe = {};
      r.forEach((x) => {
        jenisKerusakanServis(x).forEach((j) => { hitung[j in hitung ? j : 'Lainnya'] += 1; });
        const k = namaHp(x).trim() || '-';
        perTipe[k] = (perTipe[k] || 0) + 1;
      });
      const urut = Object.entries(hitung).sort((a, b) => b[1] - a[1]);
      const maks = Math.max(1, ...urut.map((x) => x[1]));
      const tipeTop = Object.entries(perTipe).sort((a, b) => b[1] - a[1]).slice(0, 10);
      api.box.className = '';
      api.box.innerHTML = r.length ? `
        <p class="muted" style="margin:0 0 12px">Periode ${esc(teksPeriode(p))}. Dari ${r.length} servis${sv.batal ? ` (${sv.batal} dibatalkan tidak dihitung)` : ''}. Satu servis dengan beberapa kerusakan dihitung di tiap jenisnya.</p>
        <div class="rank">${urut.map(([j, n]) => `
          <div class="rank-baris">
            <span class="rank-nama">${esc(j)}</span>
            <span class="rank-bar"><i style="width:${(n / maks) * 100}%" data-tip="${esc(j)}: ${n} unit"></i></span>
            <span class="rank-nilai"><b>${n}</b> unit <span class="muted">(${Math.round((n / r.length) * 100)}%)</span></span>
          </div>`).join('')}</div>
        <h3 style="margin:20px 0 8px">Tipe HP yang paling sering diservis</h3>
        <div class="tablewrap"><table>
          <thead><tr><th>No</th><th>HP</th><th class="num">Jumlah servis</th></tr></thead>
          <tbody>${tipeTop.map(([k, n], i) => `<tr><td>${i + 1}</td><td>${esc(k)}</td><td class="num">${n}</td></tr>`).join('')}</tbody>
        </table></div>` : '<p class="muted">Tidak ada servis pada periode ini.</p>';
      api.csv('laporan-kerusakan', ['Jenis kerusakan', 'Jumlah unit'], urut.map(([j, n]) => [j, n]));
    }
  });
}

/* ---------- Laporan pembelian ---------- */
function laporanPembelian() {
  kerangkaLaporan('pembelian', 'Laporan pembelian', {
    async muat(p, api) {
      const { data, error } = await db.from('pembelian').select('no_pembelian,tanggal,supplier,total')
        .gte('tanggal', p.dari).lte('tanggal', p.sampai).order('tanggal', { ascending: true }).limit(5000);
      if (error) throw error;
      const r = data || [];
      api.box.className = '';
      api.box.innerHTML = r.length ? `
        <div class="tablewrap"><table>
          <thead><tr><th>Tanggal</th><th>No pembelian</th><th>Supplier</th><th class="num">Total</th></tr></thead>
          <tbody>${r.map((x) => `<tr><td>${tglIndo(x.tanggal)}</td><td>${esc(x.no_pembelian)}</td><td>${esc(x.supplier)}</td><td class="num">${rupiah(x.total)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th colspan="3">Total (${r.length} pembelian)</th><th class="num">${rupiah(jumlahF(r, 'total'))}</th></tr></tfoot>
        </table></div>` : '<p class="muted">Tidak ada pembelian pada periode ini.</p>';
      api.csv('laporan-pembelian', ['Tanggal', 'No pembelian', 'Supplier', 'Total'], r.map((x) => [x.tanggal, x.no_pembelian, x.supplier, x.total]));
    }
  });
}

/* ---------- Nilai stok ---------- */
function laporanStok() {
  kerangkaLaporan('stok', 'Nilai stok saat ini', {
    periode: false,
    async muat(p, api) {
      const r = (await muatBarang(true)).filter((b) => Number(b.stok) !== 0 || stokRendah(b));
      const nilai = (b) => Math.max(0, Number(b.stok)) * Number(b.harga_beli);
      const total = r.reduce((t, b) => t + nilai(b), 0);
      api.box.className = '';
      api.box.innerHTML = `
        <div class="ringkas">
          ${kotakRingkas('Jenis barang', r.length)}
          ${kotakRingkas('Total nilai stok (harga beli)', rupiah(total))}
          ${kotakRingkas('Stok hampir habis', r.filter(stokRendah).length, r.some(stokRendah) ? 'stok-rendah' : '')}
        </div>
        ${r.length ? `<div class="tablewrap"><table>
          <thead><tr><th>Barang</th><th class="num">Stok</th><th class="num">Harga beli</th><th class="num">Nilai stok</th><th class="num">Harga jual</th></tr></thead>
          <tbody>${r.map((b) => `<tr><td>${esc(b.nama)}<br><span class="muted">${esc(b.kategori || '-')}</span></td>
            <td class="num ${stokRendah(b) ? 'stok-rendah' : ''}">${Number(b.stok)} ${esc(b.satuan)}</td>
            <td class="num">${rupiah(b.harga_beli)}</td><td class="num">${rupiah(nilai(b))}</td><td class="num">${rupiah(b.harga_jual)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th colspan="3">Total</th><th class="num">${rupiah(total)}</th><th></th></tr></tfoot>
        </table></div>` : '<p class="muted">Belum ada barang dengan stok.</p>'}`;
      api.csv('nilai-stok', ['Barang', 'Kategori', 'Stok', 'Satuan', 'Harga beli', 'Nilai stok', 'Harga jual'],
        r.map((b) => [b.nama, b.kategori || '', b.stok, b.satuan, b.harga_beli, nilai(b), b.harga_jual]));
    }
  });
}

/* ---------- Bagian teknisi ---------- */
function laporanTeknisi() {
  kerangkaLaporan('teknisi', 'Bagian teknisi', {
    async muat(p, api) {
      const sv = await ambilServisLaporan(p);
      const per = {};
      sv.aktif.forEach((x) => {
        const k = x.teknisi || 'Tanpa teknisi';
        const t = per[k] || (per[k] = { n: 0, omzet: 0, profit: 0, bagian: 0 });
        t.n += 1; t.omzet += Number(x.biaya || 0); t.profit += Number(x.profit || 0); t.bagian += Number(x.bagian_teknisi || 0);
      });
      const nama = Object.keys(per).sort();
      api.box.className = '';
      api.box.innerHTML = nama.length ? `
        <div class="tablewrap"><table>
          <thead><tr><th>Teknisi</th><th class="num">Servis</th><th class="num">Omzet</th><th class="num">Profit</th><th class="num">Bagian teknisi</th></tr></thead>
          <tbody>${nama.map((k) => `<tr><td>${esc(k)}</td><td class="num">${per[k].n}</td><td class="num">${rupiah(per[k].omzet)}</td><td class="num">${rupiah(per[k].profit)}</td><td class="num">${rupiah(per[k].bagian)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th>Total</th><th class="num">${sv.aktif.length}</th><th class="num">${rupiah(jumlahF(sv.aktif, 'biaya'))}</th><th class="num">${rupiah(jumlahF(sv.aktif, 'profit'))}</th><th class="num">${rupiah(jumlahF(sv.aktif, 'bagian_teknisi'))}</th></tr></tfoot>
        </table></div>
        <p class="muted" style="margin:8px 0 0">Periode ${esc(teksPeriode(p))}. Bagian = persentase teknisi x profit yang berlaku saat servis dicatat.</p>`
        : '<p class="muted">Tidak ada servis pada periode ini.</p>';
      api.csv('bagian-teknisi', ['Teknisi', 'Servis', 'Omzet', 'Profit', 'Bagian teknisi'], nama.map((k) => [k, per[k].n, per[k].omzet, per[k].profit, per[k].bagian]));
    }
  });
}


/* =====================================================
   PENGELUARAN
   ===================================================== */
async function muatKategoriPengeluaran() {
  const { data, error } = await db.from('kategori_pengeluaran').select('id,nama').order('nama');
  if (error) throw error;
  return data || [];
}

async function viewPengeluaran() {
  content.innerHTML = `
    <h1 class="judul-halaman">Pengeluaran</h1>
    <div class="card">
      <div class="blok-judul">
        <h2 style="margin:0">Pengeluaran operasional</h2>
        <button class="btn small" type="button" id="btnBaruKeluar">+ Pengeluaran</button>
      </div>
      <p class="muted" style="margin-top:0">Untuk ganti rugi dan pengeluaran lain. Semuanya ditanggung toko, jadi mengurangi laba toko dan tidak mengurangi bagian teknisi. Untuk beli sparepart, pakai menu Pembelian.</p>

      <form id="formKeluar" class="form-inline" hidden autocomplete="off">
        <div class="grid">
          <label>Tanggal<input type="date" name="tanggal" required></label>
          <label>Kategori<select name="kategori" required></select></label>
          <label>Jumlah (Rp)<input type="number" name="jumlah" min="0" step="500" inputmode="numeric" required></label>
          <label>Terkait servis <span class="muted">(opsional, misal untuk ganti rugi)</span><select name="servis_id"></select></label>
          <label class="full">Keterangan<input name="keterangan" placeholder="contoh: ganti LCD customer yang pecah saat dikerjakan"></label>
        </div>
        <div class="error" id="keluarError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="keluarSimpan">Simpan</button>
          <button class="btn ghost" type="button" id="keluarBatal">Batal</button>
        </div>
      </form>

      <div class="periode">
        <div class="chips">
          <button type="button" class="btn ghost small" data-p="hari">Hari ini</button>
          <button type="button" class="btn ghost small" data-p="bulan">Bulan ini</button>
          <button type="button" class="btn ghost small" data-p="lalu">Bulan lalu</button>
          <button type="button" class="btn ghost small" data-p="tahun">Tahun ini</button>
        </div>
        <label>Dari<input type="date" id="pDari"></label>
        <label>Sampai<input type="date" id="pSampai"></label>
        <label>Kategori<select id="fKategori"><option value="">Semua</option></select></label>
      </div>
      <div id="totalKeluar" class="total-keluar"></div>
      <div id="listKeluar" style="margin-top:10px" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formKeluar');
  const err = document.getElementById('keluarError');
  const box = document.getElementById('listKeluar');
  const dari = document.getElementById('pDari'), sampai = document.getElementById('pSampai');
  const fKat = document.getElementById('fKategori');
  let rows = [], kategori = [], servisList = [], editId = null;

  const labelServis = (s) => `${tglIndo(s.tanggal_masuk)} - ${s.nama_customer} - ${namaHp(s)}`;
  const tbl = tabelRef(box, {
    urutAwal: 1, arahAwal: 'desc',
    kolom: [
      { t: 'Kode', sort: (r) => r.no_pengeluaran || '', sel: (r) => r.no_pengeluaran ? `<a class="kode" href="#" data-lihat="${esc(r.id)}">${esc(r.no_pengeluaran)}</a>` : '<span class="muted">-</span>' },
      { t: 'Tanggal', sort: (r) => r.tanggal, sel: (r) => tglIndo(r.tanggal) },
      { t: 'Kategori', sort: (r) => r.kategori, sel: (r) => esc(r.kategori) },
      { t: 'Keterangan', sel: (r) => {
          const s = servisList.find((x) => x.id === r.servis_id);
          return `${esc(r.keterangan || '-')}${s ? `<br><span class="muted">Servis: ${esc(labelServis(s))}</span>` : ''}`;
        } },
      { t: 'Jumlah', num: true, sort: (r) => Number(r.jumlah), sel: (r) => rupiah(r.jumlah) }
    ],
    aksi: (r) => aksiIkon(r.id),
    kosong: '<p class="muted">Belum ada pengeluaran pada periode ini.</p>'
  });
  const isiDropdown = () => {
    form.kategori.innerHTML = kategori.map((k) => `<option value="${esc(k.nama)}">${esc(k.nama)}</option>`).join('');
    form.servis_id.innerHTML = '<option value="">- tidak terkait servis -</option>' +
      servisList.map((s) => `<option value="${esc(s.id)}">${esc(labelServis(s))}</option>`).join('');
  };
  const tutup = () => { form.hidden = true; editId = null; err.hidden = true; };
  function buka(r) {
    editId = r ? r.id : null;
    form.reset();
    isiDropdown();
    form.tanggal.value = r ? r.tanggal : hariIni();
    if (r && !kategori.some((k) => k.nama === r.kategori)) {   // kategori lama yang sudah dihapus
      form.kategori.insertAdjacentHTML('beforeend', `<option value="${esc(r.kategori)}">${esc(r.kategori)}</option>`);
    }
    if (r) {
      form.kategori.value = r.kategori;
      form.jumlah.value = r.jumlah;
      form.keterangan.value = r.keterangan || '';
      form.servis_id.value = r.servis_id || '';
    }
    err.hidden = true;
    form.hidden = false;
    form.jumlah.focus();
  }
  document.getElementById('btnBaruKeluar').addEventListener('click', () => buka(null));
  document.getElementById('keluarBatal').addEventListener('click', tutup);

  async function muat() {
    box.className = 'muted';
    box.textContent = 'Memuat...';
    let q = db.from('pengeluaran').select('*').gte('tanggal', dari.value).lte('tanggal', sampai.value)
      .order('tanggal', { ascending: false }).order('created_at', { ascending: false }).limit(1000);
    if (fKat.value) q = q.eq('kategori', fKat.value);
    const { data, error } = await q;
    if (error) return tampilkanError(box, error);
    rows = data || [];
    document.getElementById('totalKeluar').innerHTML = `Total pengeluaran periode ini: <b>${rupiah(jumlahF(rows, 'jumlah'))}</b> (${rows.length} catatan)`;
    tbl.gambar(rows);
  }

  const isiPeriode = () => { dari.value = periodeAktif().dari; sampai.value = periodeAktif().sampai; };
  content.querySelector('.chips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-p]');
    if (!b) return;
    PERIODE = presetPeriode(b.dataset.p);
    isiPeriode();
    muat();
  });
  const ubahPeriode = () => {
    if (!dari.value || !sampai.value) return;
    if (dari.value > sampai.value) return toast('Tanggal "Dari" tidak boleh setelah "Sampai"');
    PERIODE = { dari: dari.value, sampai: sampai.value };
    muat();
  };
  dari.addEventListener('change', ubahPeriode);
  sampai.addEventListener('change', ubahPeriode);
  fKat.addEventListener('change', muat);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const jumlah = Number(form.jumlah.value);
    if (!form.kategori.value) { err.textContent = 'Pilih kategori. Tambah kategori lewat Pengaturan > Kategori pengeluaran.'; err.hidden = false; return; }
    if (!(jumlah >= 0) || form.jumlah.value === '') { err.textContent = 'Isi jumlah pengeluaran.'; err.hidden = false; return; }
    const payload = {
      tanggal: form.tanggal.value,
      kategori: form.kategori.value,
      keterangan: form.keterangan.value.trim() || null,
      jumlah,
      servis_id: form.servis_id.value || null
    };
    const btn = document.getElementById('keluarSimpan');
    btn.disabled = true;
    let gagal = null;
    try {
      if (editId) {
        const u = await db.from('pengeluaran').update(payload).eq('id', editId);
        if (u.error) throw u.error;
      } else {
        await sisipDenganKode('pengeluaran', 'no_pengeluaran', 'PK', payload.tanggal, payload);
      }
    } catch (er) { gagal = er; }
    btn.disabled = false;
    if (gagal) { err.textContent = 'Gagal menyimpan: ' + pesanError(gagal); err.hidden = false; return; }
    toast('Pengeluaran tersimpan');
    tutup();
    muat();
  });

  box.addEventListener('click', async (e) => {
    const lihat = e.target.closest('[data-lihat]');
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');
    if (lihat) {
      e.preventDefault();
      const r = rows.find((x) => x.id === lihat.dataset.lihat);
      if (r) {
        const s = servisList.find((x) => x.id === r.servis_id);
        modalDetail('Detail pengeluaran', [['Kode', esc(r.no_pengeluaran || '-')], ['Tanggal', tglIndo(r.tanggal)], ['Kategori', esc(r.kategori)],
          ['Jumlah', `<b>${rupiah(r.jumlah)}</b>`], ['Keterangan', esc(r.keterangan || '-')], ['Terkait servis', s ? esc(labelServis(s)) : '-']]);
      }
      return;
    }
    if (ubah) { buka(rows.find((x) => x.id === ubah.dataset.ubah)); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    if (hapus) {
      const r = rows.find((x) => x.id === hapus.dataset.hapus);
      if (!r || !confirm(`Hapus pengeluaran ${r.kategori} sebesar ${rupiah(r.jumlah)}?`)) return;
      const { error } = await db.from('pengeluaran').delete().eq('id', r.id);
      if (error) return toast('Gagal menghapus: ' + pesanError(error));
      toast('Pengeluaran dihapus');
      muat();
    }
  });

  isiPeriode();
  try {
    const [k, s] = await Promise.all([
      muatKategoriPengeluaran(),
      db.from('servis').select('id,tanggal_masuk,nama_customer,merk_hp,tipe_hp').order('tanggal_masuk', { ascending: false }).limit(300)
    ]);
    kategori = k;
    servisList = s.error ? [] : (s.data || []);
  } catch (er) {
    return tampilkanError(box, er);
  }
  fKat.innerHTML = '<option value="">Semua</option>' + kategori.map((k) => `<option value="${esc(k.nama)}">${esc(k.nama)}</option>`).join('');
  isiDropdown();
  muat();
}

/* ---------- Pengaturan > Kategori pengeluaran ---------- */
async function viewKategoriPengeluaran() {
  content.innerHTML = `
    <h1>Pengaturan</h1>
    ${subTabs('kategori', 'pengaturan')}
    <div class="card">
      <h2>Kategori pengeluaran</h2>
      <p class="muted" style="margin-top:0">Daftar kategori yang muncul di menu Pengeluaran. Pengeluaran yang sudah tercatat tidak ikut terhapus bila kategorinya dihapus.</p>
      <form id="formKat" class="form-inline" autocomplete="off">
        <div class="grid">
          <label>Kategori baru<input name="nama" required placeholder="contoh: Transportasi"></label>
          <div style="align-self:end"><button class="btn" type="submit">Tambah</button></div>
        </div>
        <div class="error" id="katError" hidden></div>
      </form>
      <div id="listKat" style="margin-top:12px" class="muted">Memuat...</div>
    </div>`;
  const box = document.getElementById('listKat');
  const form = document.getElementById('formKat');
  const err = document.getElementById('katError');
  async function muat() {
    let rows;
    try { rows = await muatKategoriPengeluaran(); } catch (e) { return tampilkanError(box, e); }
    box.className = '';
    box.innerHTML = rows.length ? `<div class="tablewrap"><table>
      <thead><tr><th>No</th><th>Kategori</th><th></th></tr></thead>
      <tbody>${rows.map((k, i) => `<tr><td>${i + 1}</td><td>${esc(k.nama)}</td>
        <td class="act"><button class="btn danger small" data-hapus="${esc(k.id)}">Hapus</button></td></tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">Belum ada kategori.</p>';
    box.querySelectorAll('[data-hapus]').forEach((b) => b.addEventListener('click', async () => {
      const k = rows.find((x) => x.id === b.dataset.hapus);
      if (!k || !confirm(`Hapus kategori ${k.nama}?`)) return;
      const { error } = await db.from('kategori_pengeluaran').delete().eq('id', k.id);
      if (error) return toast('Gagal menghapus: ' + pesanError(error));
      toast('Kategori dihapus');
      muat();
    }));
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.hidden = true;
    const nama = form.nama.value.trim();
    if (!nama) return;
    const { error } = await db.from('kategori_pengeluaran').insert({ nama });
    if (error) {
      err.textContent = error.code === '23505' ? 'Kategori itu sudah ada.' : 'Gagal menyimpan: ' + pesanError(error);
      err.hidden = false;
      return;
    }
    form.reset();
    toast('Kategori ditambahkan');
    muat();
  });
  muat();
}

/* ---------- Laporan > Pengeluaran ---------- */
function laporanPengeluaran() {
  kerangkaLaporan('pengeluaran', 'Laporan pengeluaran', {
    async muat(p, api) {
      const { data, error } = await db.from('pengeluaran').select('tanggal,kategori,keterangan,jumlah')
        .gte('tanggal', p.dari).lte('tanggal', p.sampai).order('tanggal', { ascending: true }).limit(5000);
      if (error) throw error;
      const r = data || [];
      const total = jumlahF(r, 'jumlah');
      const per = {};
      r.forEach((x) => { per[x.kategori] = (per[x.kategori] || 0) + Number(x.jumlah || 0); });
      const urut = Object.entries(per).sort((a, b) => b[1] - a[1]);
      const maks = Math.max(1, ...urut.map((x) => x[1]));
      api.box.className = '';
      api.box.innerHTML = r.length ? `
        <p class="muted" style="margin:0 0 12px">Periode ${esc(teksPeriode(p))}. Total pengeluaran <b>${rupiah(total)}</b> dari ${r.length} catatan.</p>
        <div class="rank">${urut.map(([k, n]) => `
          <div class="rank-baris rank-uang">
            <span class="rank-nama">${esc(k)}</span>
            <span class="rank-bar"><i style="width:${(n / maks) * 100}%" data-tip="${esc(k)}: ${rupiah(n)}"></i></span>
            <span class="rank-nilai"><b>${rupiah(n)}</b> <span class="muted">(${total ? Math.round((n / total) * 100) : 0}%)</span></span>
          </div>`).join('')}</div>
        <h3 style="margin:20px 0 8px">Rincian</h3>
        <div class="tablewrap"><table>
          <thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th class="num">Jumlah</th></tr></thead>
          <tbody>${r.map((x) => `<tr><td>${tglIndo(x.tanggal)}</td><td>${esc(x.kategori)}</td><td>${esc(x.keterangan || '-')}</td><td class="num">${rupiah(x.jumlah)}</td></tr>`).join('')}</tbody>
          <tfoot><tr><th colspan="3">Total</th><th class="num">${rupiah(total)}</th></tr></tfoot>
        </table></div>` : '<p class="muted">Tidak ada pengeluaran pada periode ini.</p>';
      api.csv('laporan-pengeluaran', ['Tanggal', 'Kategori', 'Keterangan', 'Jumlah'], r.map((x) => [x.tanggal, x.kategori, x.keterangan || '', x.jumlah]));
    }
  });
}


terapkanTema(ambilTema(), false);

(async () => {
  try {
    if (typeof CONFIG === 'undefined') {
      throw new Error('File config.js tidak ditemukan di hosting. Pastikan config.js ikut diunggah.');
    }
    await mulai();
  } catch (err) {
    console.error(err);
    tampilkanGagalMulai(err);
  }
})();

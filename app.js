'use strict';

/* =====================================================
   Aplikasi Ponselia - servis HP
   Tahap 1-2: Login, Dashboard, Transaksi Servis, Data Customer
   ===================================================== */

const MENU = [
  { id: 'dashboard',  label: 'Dashboard',  icon: '📊' },
  { id: 'servis',     label: 'Servis',     icon: '🛠️', sub: [
      { id: 'catat',  label: 'Catat transaksi', href: '#/servis' },
      { id: 'status', label: 'Status servis',   href: '#/servis/status' },
      { id: 'nota',   label: 'Nota servis',     href: '#/servis/nota' }
  ] },
  { id: 'pembelian',  label: 'Pembelian',  icon: '📦' },
  { id: 'customer',   label: 'Customer',   icon: '👥' },
  { id: 'laporan',    label: 'Laporan',    icon: '📑' },
  { id: 'pengaturan', label: 'Pengaturan', icon: '⚙️' }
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
  render();
}

function render() {
  if (!user) renderLogin();
  else { renderShell(); renderHalaman(); }
}

/* ---------- Login ---------- */
function renderLogin() {
  app.innerHTML = `
    <div class="login">
      <div class="card">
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

  document.getElementById('formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const btn = f.querySelector('button');
    const err = document.getElementById('loginError');
    err.hidden = true;
    btn.disabled = true;
    btn.textContent = 'Memproses...';

    const username = f.username.value.trim().toLowerCase().replace(/\s+/g, '');
    const email = username.includes('@') ? username : `${username}@${CONFIG.EMAIL_DOMAIN}`;
    const { error } = await db.auth.signInWithPassword({ email, password: f.password.value });

    if (error) {
      err.textContent = 'Username atau password salah.';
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
        <span class="brand">${esc(CONFIG.NAMA_TOKO)}</span>
        <span class="who">👤 ${esc(nama)} <button class="btn link" id="btnKeluar">Keluar</button></span>
      </header>
      <nav class="nav">
        ${MENU.map((m) => {
          const utama = `<a href="#/${m.id}" data-id="${m.id}"><span class="ic">${m.icon}</span><span>${m.label}</span>${m.sub ? '<span class="chev">▾</span>' : ''}</a>`;
          if (!m.sub) return utama;
          return `<div class="grp" data-id="${m.id}">${utama}<div class="subnav">${m.sub.map((s) =>
            `<a href="${s.href}" data-sub="${s.id}">${s.label}</a>`).join('')}</div></div>`;
        }).join('')}
      </nav>
      <main id="content"></main>
    </div>`;
  content = document.getElementById('content');
  document.getElementById('btnKeluar').addEventListener('click', async () => {
    await db.auth.signOut();
  });
}

function renderHalaman() {
  const bagian = (location.hash || '#/dashboard').replace(/^#\//, '').split('/');
  const halaman = bagian[0] || 'dashboard';
  const param = bagian[1];
  const param2 = bagian[2];

  document.querySelectorAll('.nav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.id === halaman));
  const sub = halaman === 'servis' ? (param || 'catat') : null;
  document.querySelectorAll('.grp').forEach((g) =>
    g.classList.toggle('open', g.dataset.id === halaman));
  document.querySelectorAll('.subnav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.sub === sub && a.closest('.grp').dataset.id === halaman));
  window.scrollTo(0, 0);

  if (halaman === 'dashboard') return viewDashboard();
  if (halaman === 'servis') {
    if (param === 'status') return viewStatusServis();
    if (param === 'nota') return viewNotaServis(param2);
    return viewServis();
  }
  if (halaman === 'customer') return param ? viewCustomerDetail(param) : viewCustomerList();
  if (halaman === 'pembelian') return viewBelumAda('Pembelian');
  if (halaman === 'laporan') return viewBelumAda('Laporan');
  if (halaman === 'pengaturan') return viewBelumAda('Pengaturan');
  location.hash = '#/dashboard';
}

function viewBelumAda(judul) {
  content.innerHTML = `<h1>${esc(judul)}</h1>
    <div class="card center muted">Menu ini akan dibuat pada tahap berikutnya.</div>`;
}

function tampilkanError(el, err) {
  el.innerHTML = `<div class="card"><div class="error">Gagal memuat data: ${esc(pesanError(err))}</div></div>`;
}

/* ---------- Dashboard ---------- */
async function viewDashboard() {
  content.innerHTML = `<h1>Dashboard</h1><div id="dash" class="muted">Memuat...</div>`;
  const awalBulan = hariIni().slice(0, 8) + '01';

  const [bulan, terbaru] = await Promise.all([
    db.from('servis').select('tanggal_masuk,biaya').gte('tanggal_masuk', awalBulan),
    db.from('servis').select('id,tanggal_masuk,nama_customer,merk_hp,tipe_hp,kerusakan,biaya')
      .order('tanggal_masuk', { ascending: false })
      .order('created_at', { ascending: false }).limit(5)
  ]);

  const dash = document.getElementById('dash');
  if (bulan.error || terbaru.error) return tampilkanError(dash, bulan.error || terbaru.error);

  const hari = hariIni();
  const rowsBulan = bulan.data || [];
  const rowsHari = rowsBulan.filter((r) => r.tanggal_masuk === hari);
  const jumlah = (rows) => rows.reduce((t, r) => t + Number(r.biaya || 0), 0);

  dash.className = '';
  dash.innerHTML = `
    <div class="stats">
      <div class="stat"><div class="k">Servis masuk hari ini</div><div class="v">${rowsHari.length}</div></div>
      <div class="stat"><div class="k">Biaya servis hari ini</div><div class="v">${rupiah(jumlah(rowsHari))}</div></div>
      <div class="stat"><div class="k">Servis bulan ini</div><div class="v">${rowsBulan.length}</div></div>
      <div class="stat"><div class="k">Biaya servis bulan ini</div><div class="v">${rupiah(jumlah(rowsBulan))}</div></div>
    </div>
    <div class="card">
      <h2>5 servis terakhir</h2>
      ${(terbaru.data || []).length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>Tanggal</th><th>Customer</th><th>HP</th><th>Kerusakan</th><th class="num">Biaya</th></tr></thead>
        <tbody>${terbaru.data.map((r) => `<tr>
          <td>${tglIndo(r.tanggal_masuk)}</td><td>${esc(r.nama_customer)}</td>
          <td>${esc(namaHp(r))}</td><td>${esc(r.kerusakan)}</td><td class="num">${rupiah(r.biaya)}</td></tr>`).join('')}
        </tbody></table></div>` : '<p class="muted">Belum ada transaksi servis.</p>'}
      <div class="row"><a class="btn" href="#/servis" style="text-decoration:none">+ Servis baru</a></div>
    </div>`;
}

/* ---------- Servis (submenu: Catat transaksi, Status servis, Nota servis) ---------- */
function subTabs(aktif) {
  const tabs = [
    { id: 'catat',  label: 'Catat transaksi', href: '#/servis' },
    { id: 'status', label: 'Status servis',   href: '#/servis/status' },
    { id: 'nota',   label: 'Nota servis',     href: '#/servis/nota' }
  ];
  return `<div class="subtabs">${tabs.map((t) =>
    `<a href="${t.href}" class="${t.id === aktif ? 'active' : ''}">${t.label}</a>`).join('')}</div>`;
}

/* ---------- Servis > Status servis ---------- */
function statusServis(r) {
  if (r.tanggal_cancel) return { teks: 'Dibatalkan', kelas: 'batal' };
  if (r.tanggal_selesai) return { teks: 'Selesai', kelas: 'selesai' };
  if (r.tanggal_proses) return { teks: 'Diproses', kelas: 'proses' };
  return { teks: 'Menunggu', kelas: 'tunggu' };
}

async function viewStatusServis() {
  content.innerHTML = `
    <h1 class="noprint">Servis</h1>
    ${subTabs('status')}
    <div class="card">
      <div class="filter">
        <input id="cariStatus" type="search" placeholder="Cari nama, nomor telepon, atau tipe HP">
        <select id="filterStatus">
          <option value="">Semua status</option>
          <option value="tunggu">Menunggu</option>
          <option value="proses">Diproses</option>
          <option value="selesai">Selesai</option>
          <option value="batal">Dibatalkan</option>
        </select>
      </div>
      <div id="listStatus" style="margin-top:12px" class="muted">Memuat...</div>
    </div>`;

  const box = document.getElementById('listStatus');
  let rows = [];

  function gambar() {
    const kata = document.getElementById('cariStatus').value.trim().toLowerCase();
    const filter = document.getElementById('filterStatus').value;
    const tampil = rows.filter((r) => {
      if (filter && statusServis(r).kelas !== filter) return false;
      if (!kata) return true;
      return [r.nama_customer, r.no_hp, r.merk_hp, r.tipe_hp].some((v) => String(v || '').toLowerCase().includes(kata));
    });

    const sel = (r, field) => r[field]
      ? `<input type="date" value="${esc(r[field])}" data-id="${esc(r.id)}" data-f="${field}">`
      : `<input type="date" value="" data-id="${esc(r.id)}" data-f="${field}">
         <button class="btn ghost small" data-hariini="${esc(r.id)}|${field}">Hari ini</button>`;

    box.className = '';
    box.innerHTML = tampil.length ? `
      <div class="tablewrap"><table class="tbl-status">
        <thead><tr><th>Customer</th><th>HP</th><th>Status</th><th>Masuk</th><th>Proses</th><th>Cancel</th><th>Selesai</th><th></th></tr></thead>
        <tbody>${tampil.map((r) => {
          const st = statusServis(r);
          return `<tr>
            <td>${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span></td>
            <td>${esc(namaHp(r))}<br><span class="muted">${esc(r.kerusakan)}</span></td>
            <td><span class="badge ${st.kelas}">${st.teks}</span></td>
            <td>${tglIndo(r.tanggal_masuk)}</td>
            <td class="tgl">${sel(r, 'tanggal_proses')}</td>
            <td class="tgl">${sel(r, 'tanggal_cancel')}</td>
            <td class="tgl">${sel(r, 'tanggal_selesai')}</td>
            <td class="act"><a class="btn ghost small" href="#/servis/nota/${esc(r.id)}">Nota</a></td>
          </tr>`;
        }).join('')}</tbody></table></div>
      <p class="muted" style="margin:8px 0 0">Menampilkan maksimal 200 servis terbaru. Tanggal bisa diubah langsung di kolomnya.</p>`
      : '<p class="muted">Tidak ada servis yang cocok.</p>';
  }

  async function muat() {
    const { data, error } = await db.from('servis')
      .select('id,tanggal_masuk,tanggal_proses,tanggal_cancel,tanggal_selesai,nama_customer,no_hp,merk_hp,tipe_hp,kerusakan')
      .order('tanggal_masuk', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) return tampilkanError(box, error);
    rows = data || [];
    gambar();
  }

  async function simpanTanggal(id, field, nilai) {
    const r = rows.find((x) => x.id === id);
    if (!r) return;
    const baru = { ...r, [field]: nilai || null };
    if (baru.tanggal_proses && baru.tanggal_proses < baru.tanggal_masuk) {
      toast('Tanggal proses tidak boleh sebelum tanggal masuk');
      return gambar();
    }
    if (baru.tanggal_cancel && baru.tanggal_selesai) {
      toast('Tanggal cancel dan tanggal selesai tidak bisa terisi bersamaan');
      return gambar();
    }
    if (baru.tanggal_cancel && baru.tanggal_cancel < (baru.tanggal_proses || baru.tanggal_masuk)) {
      toast('Tanggal cancel tidak boleh sebelum tanggal proses atau tanggal masuk');
      return gambar();
    }
    if (baru.tanggal_selesai && baru.tanggal_selesai < (baru.tanggal_proses || baru.tanggal_masuk)) {
      toast('Tanggal selesai tidak boleh sebelum tanggal proses atau tanggal masuk');
      return gambar();
    }
    const { error } = await db.from('servis').update({ [field]: nilai || null }).eq('id', id);
    if (error) {
      toast('Gagal menyimpan: ' + pesanError(error));
      return gambar();
    }
    r[field] = nilai || null;
    toast('Tersimpan');
    gambar();
  }

  box.addEventListener('change', (e) => {
    const inp = e.target.closest('input[data-f]');
    if (inp) simpanTanggal(inp.dataset.id, inp.dataset.f, inp.value);
  });
  box.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hariini]');
    if (!btn) return;
    const [id, field] = btn.dataset.hariini.split('|');
    simpanTanggal(id, field, hariIni());
  });
  document.getElementById('cariStatus').addEventListener('input', gambar);
  document.getElementById('filterStatus').addEventListener('change', gambar);

  muat();
}

/* ---------- Servis > Nota servis ---------- */
function nomorWa(hp) {
  const n = rapikanHp(hp);
  return n.startsWith('0') ? '62' + n.slice(1) : n;
}

async function viewNotaServis(id) {
  if (!id) return viewPilihNota();

  content.innerHTML = `
    <h1 class="noprint">Servis</h1>
    ${subTabs('nota')}
    <div id="notaBox" class="muted">Memuat...</div>`;
  const box = document.getElementById('notaBox');

  const { data: r, error } = await db.from('servis')
    .select('id,tanggal_masuk,nama_customer,no_hp,merk_hp,tipe_hp,kerusakan,biaya,garansi')
    .eq('id', id).maybeSingle();
  if (error) return tampilkanError(box, error);
  if (!r) { box.textContent = 'Data servis tidak ditemukan.'; return; }

  const toko = CONFIG.NAMA_TOKO;
  box.className = '';
  box.innerHTML = `
    <p class="noprint"><a href="#/servis/nota">&larr; Pilih servis lain</a></p>
    <div class="nota" id="nota">
      <div class="nota-judul">NOTA SERVIS</div>
      <table class="nota-tbl">
        <tr><td>Nama toko</td><td>:</td><td>${esc(toko)}</td></tr>
        <tr><td>Tanggal masuk</td><td>:</td><td>${tglIndo(r.tanggal_masuk)}</td></tr>
        <tr><td>Nama customer</td><td>:</td><td>${esc(r.nama_customer)}</td></tr>
        <tr><td>Nomor HP</td><td>:</td><td>${esc(r.no_hp)}</td></tr>
        <tr><td>HP</td><td>:</td><td>${esc(namaHp(r))}</td></tr>
        <tr><td>Kerusakan</td><td>:</td><td>${esc(r.kerusakan)}</td></tr>
        <tr><td>Biaya</td><td>:</td><td><b>${rupiah(r.biaya)}</b></td></tr>
        <tr><td>Garansi</td><td>:</td><td>${esc(r.garansi || '-')}</td></tr>
      </table>
      <p class="nota-foot">Terima kasih telah mempercayakan servis HP Anda kepada ${esc(toko)}.</p>
    </div>
    <div class="row noprint">
      <button class="btn" id="btnCetak">🖨️ Cetak</button>
      <button class="btn" id="btnWa" style="background:#16a34a">Kirim via WhatsApp</button>
    </div>
    <p class="muted noprint" style="margin-top:10px">PIN dan pola kunci HP tidak dicantumkan di nota.</p>`;

  document.getElementById('btnCetak').addEventListener('click', () => window.print());
  document.getElementById('btnWa').addEventListener('click', () => {
    const teks = [
      `*NOTA SERVIS - ${toko}*`,
      '',
      `Tanggal masuk: ${tglIndo(r.tanggal_masuk)}`,
      `Nama customer: ${r.nama_customer}`,
      `Nomor HP: ${r.no_hp}`,
      `HP: ${namaHp(r)}`,
      `Kerusakan: ${r.kerusakan}`,
      `Biaya: ${rupiah(r.biaya)}`,
      `Garansi: ${r.garansi || '-'}`,
      '',
      `Terima kasih telah mempercayakan servis HP Anda kepada ${toko}.`
    ].join('\n');
    window.open(`https://wa.me/${nomorWa(r.no_hp)}?text=${encodeURIComponent(teks)}`, '_blank', 'noopener');
  });
}

async function viewPilihNota() {
  content.innerHTML = `
    <h1 class="noprint">Servis</h1>
    ${subTabs('nota')}
    <div class="card">
      <h2>Pilih servis untuk dibuatkan nota</h2>
      <input id="cariNota" type="search" placeholder="Cari nama, nomor telepon, atau tipe HP">
      <div id="listNota" style="margin-top:12px" class="muted">Memuat...</div>
    </div>`;

  const box = document.getElementById('listNota');
  let rows = [];

  function gambar() {
    const kata = document.getElementById('cariNota').value.trim().toLowerCase();
    const tampil = rows.filter((r) => !kata ||
      [r.nama_customer, r.no_hp, r.merk_hp, r.tipe_hp].some((v) => String(v || '').toLowerCase().includes(kata)));
    box.className = '';
    box.innerHTML = tampil.length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>Tanggal</th><th>Customer</th><th>HP</th><th class="num">Biaya</th><th></th></tr></thead>
        <tbody>${tampil.map((r) => `<tr>
          <td>${tglIndo(r.tanggal_masuk)}</td>
          <td>${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span></td>
          <td>${esc(namaHp(r))}</td>
          <td class="num">${rupiah(r.biaya)}</td>
          <td class="act"><a class="btn small" href="#/servis/nota/${esc(r.id)}">Lihat nota</a></td>
        </tr>`).join('')}</tbody></table></div>`
      : '<p class="muted">Tidak ada servis yang cocok.</p>';
  }

  const { data, error } = await db.from('servis')
    .select('id,tanggal_masuk,nama_customer,no_hp,merk_hp,tipe_hp,biaya')
    .order('tanggal_masuk', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(100);
  if (error) return tampilkanError(box, error);
  rows = data || [];
  gambar();
  document.getElementById('cariNota').addEventListener('input', gambar);
}

async function viewServis() {
  content.innerHTML = `
    <h1>Servis</h1>
    ${subTabs('catat')}
    <div class="card">
      <h2 id="judulForm">Servis baru</h2>
      <form id="formServis" autocomplete="off">

        <div class="blok">
          <div class="blok-judul">
            <h3>1. Data customer</h3>
            <button class="btn green small" type="button" id="btnCustBaru">+ Customer baru</button>
          </div>

          <div id="boxCustBaru" class="custbaru" hidden>
            <div class="grid">
              <label>Nama customer<input id="cbNama"></label>
              <label>Kontak (WhatsApp)<input id="cbHp" type="tel" inputmode="tel" placeholder="08xxxxxxxxxx"></label>
              <label class="full">Alamat<input id="cbAlamat"></label>
            </div>
            <div class="error" id="cbError" hidden></div>
            <div class="row">
              <button class="btn small" type="button" id="cbSimpan">Simpan customer</button>
              <button class="btn ghost small" type="button" id="cbBatal">Batal</button>
            </div>
          </div>

          <div class="grid">
            <label class="full">Nama konsumen <span class="wajib">*</span>
              <input id="custPilih" list="daftarCust" placeholder="Ketik atau pilih customer"></label>
            <datalist id="daftarCust"></datalist>
            <label>Alamat<input id="custAlamat" readonly></label>
            <label>Kontak (WhatsApp)<input id="custHp" readonly></label>
          </div>
          <div id="riwayat"></div>
        </div>

        <div class="blok">
          <h3>2. Data servis</h3>
          <div class="grid">
            <label>Tanggal masuk<input type="date" name="tanggal_masuk" required></label>
            <label>Merk HP<input name="merk_hp" list="daftarMerk" required placeholder="contoh: Samsung"></label>
            <datalist id="daftarMerk">${['Samsung', 'Oppo', 'Vivo', 'Xiaomi', 'Realme', 'iPhone', 'Infinix', 'Tecno', 'Itel', 'Advan', 'Asus', 'Huawei', 'Nokia', 'Poco', 'Lenovo']
              .map((m) => `<option value="${m}"></option>`).join('')}</datalist>
            <label>Tipe HP<input name="tipe_hp" required placeholder="contoh: A12"></label>
            <label>IMEI HP<input name="imei" inputmode="numeric" placeholder="15 digit"></label>
            <label class="full">Kerusakan<textarea name="kerusakan" rows="2" required></textarea></label>
            <div class="full">
              <div class="lbl">Kelengkapan yang diserahkan</div>
              <div class="cek">
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Simcard"> Simcard</label>
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Case"> Case</label>
                <label class="cekitem"><input type="checkbox" name="kelengkapan" value="Charger"> Charger</label>
              </div>
              <input name="kelengkapan_lain" placeholder="Lainnya, contoh: memory card, kabel data">
            </div>
          </div>
        </div>

        <div class="blok">
          <h3>3. PIN atau pola kunci layar</h3>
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

        <div class="blok">
          <h3>4. Biaya dan garansi <span class="muted" style="font-weight:400">(boleh diisi nanti lewat Ubah)</span></h3>
          <div class="grid">
            <label>Biaya servis (Rp)<input type="number" name="biaya" min="0" step="500" inputmode="numeric" value="0"></label>
            <label>Garansi<input name="garansi" placeholder="contoh: 30 hari"></label>
          </div>
        </div>

        <div class="error" id="formError" hidden></div>
        <div class="row">
          <button class="btn" type="submit" id="btnSimpan">Simpan</button>
          <button class="btn ghost" type="button" id="btnBatal" hidden>Batal ubah</button>
        </div>
      </form>
    </div>
    <div class="card">
      <h2>Daftar transaksi servis</h2>
      <input id="cari" type="search" placeholder="Cari nama, nomor telepon, atau tipe HP">
      <div id="daftar" style="margin-top:12px" class="muted">Memuat...</div>
    </div>`;

  const form = document.getElementById('formServis');
  const boxRiwayat = document.getElementById('riwayat');
  const formError = document.getElementById('formError');
  const inPilih = document.getElementById('custPilih');
  const boxCustBaru = document.getElementById('boxCustBaru');
  const cbError = document.getElementById('cbError');
  let editId = null;
  let rowsDaftar = [];
  let customers = [];
  let custTerpilih = null;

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
    document.getElementById('daftarCust').innerHTML =
      customers.map((c) => `<option value="${esc(labelCust(c))}"></option>`).join('');
    if (pilihId) pilihCustomer(customers.find((c) => c.id === pilihId) || null);
  }

  inPilih.addEventListener('input', () => {
    const c = customers.find((x) => labelCust(x) === inPilih.value);
    isiInfo(c || null);
  });
  inPilih.addEventListener('change', () => {
    if (custTerpilih) return;
    // Jika yang diketik cocok dengan satu nama saja, pilih otomatis
    const kata = inPilih.value.trim().toLowerCase();
    if (!kata) return;
    const cocok = customers.filter((x) => x.nama.toLowerCase() === kata);
    if (cocok.length === 1) pilihCustomer(cocok[0]);
  });

  document.getElementById('btnCustBaru').addEventListener('click', () => {
    boxCustBaru.hidden = !boxCustBaru.hidden;
    if (!boxCustBaru.hidden) document.getElementById('cbNama').focus();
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
    form.reset();
    form.tanggal_masuk.value = hariIni();
    form.biaya.value = 0;
    pola.reset();
    tampilKunci();
    isiInfo(null);
    boxCustBaru.hidden = true;
    cbError.hidden = true;
    document.getElementById('judulForm').textContent = 'Servis baru';
    document.getElementById('btnBatal').hidden = true;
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

      const payload = {
        customer_id: custTerpilih.id,
        tanggal_masuk: form.tanggal_masuk.value,
        nama_customer: custTerpilih.nama,
        no_hp: custTerpilih.no_hp,
        merk_hp: form.merk_hp.value.trim(),
        tipe_hp: form.tipe_hp.value.trim(),
        imei: form.imei.value.trim() || null,
        kerusakan: form.kerusakan.value.trim(),
        kelengkapan: ambilKelengkapan(),
        jenis_kunci: kunci ? jenis : null,
        password_pola: kunci,
        biaya: Number(form.biaya.value || 0),
        garansi: form.garansi.value.trim() || null
      };

      const res = editId
        ? await db.from('servis').update(payload).eq('id', editId)
        : await db.from('servis').insert(payload);
      if (res.error) throw res.error;

      toast(editId ? 'Transaksi diperbarui' : 'Transaksi tersimpan');
      resetForm();
      await muatDaftar();
    } catch (err) {
      formError.textContent = 'Gagal menyimpan: ' + pesanError(err);
      formError.hidden = false;
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('btnBatal').addEventListener('click', resetForm);

  /* Daftar */
  async function muatDaftar() {
    const box = document.getElementById('daftar');
    const kata = document.getElementById('cari').value.trim().replace(/[,()%*]/g, ' ').trim();

    let q = db.from('servis')
      .select('id,tanggal_masuk,nama_customer,no_hp,merk_hp,tipe_hp,imei,kerusakan,kelengkapan,jenis_kunci,password_pola,biaya,garansi,customer_id')
      .order('tanggal_masuk', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(100);
    if (kata) q = q.or(`nama_customer.ilike.%${kata}%,no_hp.ilike.%${kata}%,merk_hp.ilike.%${kata}%,tipe_hp.ilike.%${kata}%`);

    const { data, error } = await q;
    if (error) return tampilkanError(box, error);
    rowsDaftar = data || [];

    box.className = '';
    box.innerHTML = rowsDaftar.length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>Tanggal</th><th>Customer</th><th>HP</th><th>Kerusakan</th><th>Kunci</th><th class="num">Biaya</th><th></th></tr></thead>
        <tbody>${rowsDaftar.map((r) => `<tr>
          <td>${tglIndo(r.tanggal_masuk)}</td>
          <td>${esc(r.nama_customer)}<br><span class="muted">${esc(r.no_hp)}</span></td>
          <td>${esc(namaHp(r))}</td>
          <td>${esc(r.kerusakan)}${r.kelengkapan ? `<br><span class="muted">Kelengkapan: ${esc(r.kelengkapan)}</span>` : ''}</td>
          <td>${kunciHtml(r)}</td>
          <td class="num">${rupiah(r.biaya)}</td>
          <td class="act">
            <a class="btn ghost small" href="#/servis/nota/${esc(r.id)}">Nota</a>
            <button class="btn ghost small" data-ubah="${esc(r.id)}">Ubah</button>
            <button class="btn danger small" data-hapus="${esc(r.id)}">Hapus</button>
          </td></tr>`).join('')}
        </tbody></table></div>
      <p class="muted" style="margin:8px 0 0">Menampilkan maksimal 100 transaksi terbaru.</p>`
      : '<p class="muted">Tidak ada transaksi servis.</p>';
  }

  document.getElementById('daftar').addEventListener('click', async (e) => {
    const ubah = e.target.closest('[data-ubah]');
    const hapus = e.target.closest('[data-hapus]');

    if (ubah) {
      const r = rowsDaftar.find((x) => x.id === ubah.dataset.ubah);
      if (!r) return;
      editId = r.id;
      form.tanggal_masuk.value = r.tanggal_masuk;
      form.merk_hp.value = r.merk_hp || '';
      form.tipe_hp.value = r.tipe_hp;
      form.imei.value = r.imei || '';
      form.kerusakan.value = r.kerusakan;
      isiKelengkapan(r.kelengkapan);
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
      pilihCustomer(customers.find((c) => c.id === r.customer_id) || null);
      document.getElementById('judulForm').textContent = 'Ubah transaksi servis';
      document.getElementById('btnBatal').hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (hapus) {
      const r = rowsDaftar.find((x) => x.id === hapus.dataset.hapus);
      if (!r || !confirm(`Hapus transaksi servis ${r.nama_customer} (${namaHp(r)})?`)) return;
      const { error } = await db.from('servis').delete().eq('id', r.id);
      if (error) return toast('Gagal menghapus: ' + pesanError(error));
      if (editId === r.id) resetForm();
      toast('Transaksi dihapus');
      muatDaftar();
    }
  });

  let timer;
  document.getElementById('cari').addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(muatDaftar, 300);
  });

  resetForm();
  muatCustomer();
  muatDaftar();
}

/* ---------- Data Customer ---------- */
async function viewCustomerList() {
  content.innerHTML = `
    <h1>Data Customer</h1>
    <div class="card">
      <input id="cariCust" type="search" placeholder="Cari nama atau nomor telepon">
      <div id="listCust" style="margin-top:12px" class="muted">Memuat...</div>
    </div>`;

  const [c, s] = await Promise.all([
    db.from('customers').select('id,nama,no_hp').order('nama'),
    db.from('servis').select('customer_id,biaya').limit(5000)
  ]);
  const box = document.getElementById('listCust');
  if (c.error || s.error) return tampilkanError(box, c.error || s.error);

  const total = {};
  (s.data || []).forEach((r) => {
    const t = total[r.customer_id] || (total[r.customer_id] = { n: 0, biaya: 0 });
    t.n += 1;
    t.biaya += Number(r.biaya || 0);
  });
  const semua = c.data || [];

  function gambar() {
    const kata = document.getElementById('cariCust').value.trim().toLowerCase();
    const rows = semua.filter((x) => !kata || x.nama.toLowerCase().includes(kata) || x.no_hp.includes(kata));
    box.className = '';
    box.innerHTML = rows.length ? `
      <div class="tablewrap"><table>
        <thead><tr><th>Nama</th><th>No. telepon</th><th class="num">Jumlah servis</th><th class="num">Total biaya</th></tr></thead>
        <tbody>${rows.map((x) => {
          const t = total[x.id] || { n: 0, biaya: 0 };
          return `<tr class="klik" data-id="${esc(x.id)}"><td>${esc(x.nama)}</td><td>${esc(x.no_hp)}</td>
            <td class="num">${t.n}</td><td class="num">${rupiah(t.biaya)}</td></tr>`;
        }).join('')}</tbody></table></div>
      <p class="muted" style="margin:8px 0 0">Klik nama customer untuk melihat riwayat servis.</p>`
      : '<p class="muted">Belum ada customer. Customer otomatis tersimpan saat membuat transaksi servis.</p>';
  }
  gambar();

  document.getElementById('cariCust').addEventListener('input', gambar);
  box.addEventListener('click', (e) => {
    const tr = e.target.closest('tr[data-id]');
    if (tr) location.hash = '#/customer/' + tr.dataset.id;
  });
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

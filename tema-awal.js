// Dijalankan sebelum halaman digambar: pasang tema tersimpan lebih awal
// supaya warna bilah browser/HP (theme-color) langsung benar, tanpa kilat putih.
(function () {
  var gelap = false;
  try { gelap = localStorage.getItem('ponselia_tema') === 'gelap'; } catch (e) { /* abaikan */ }
  document.documentElement.dataset.theme = gelap ? 'dark' : 'light';
  var ms = document.querySelectorAll('meta[name="theme-color"]');
  for (var i = 0; i < ms.length; i++) ms[i].setAttribute('content', gelap ? '#1e293b' : '#ffffff');
})();

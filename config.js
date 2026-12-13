// Isi dua nilai ini dari Supabase: Project Settings > API
// (anon key memang boleh ada di sini; data tetap diamankan oleh login)
// PENTING: jangan pernah menaruh kunci "service_role" di file ini.
const CONFIG = {
  SUPABASE_URL: 'https://gghxevdcqtqsipdrepjw.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_xNJ4mp8AqoIiIq7DCyjfZA_mstZUtsB',
  // Username dipetakan ke email dengan domain ini, mis. "ali" -> ali@ponselia.app
  // (tidak ada email yang dikirim; ini hanya format yang diminta Supabase)
  EMAIL_DOMAIN: 'ponselia.app',
  NAMA_TOKO: 'Ponselia'
};

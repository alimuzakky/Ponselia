// Isi dua nilai ini dari Supabase: Project Settings > API
// (anon key memang boleh ada di sini; data tetap diamankan oleh login)
// PENTING: jangan pernah menaruh kunci "service_role" di file ini.
const CONFIG = {
  SUPABASE_URL: 'https://gghxevdcqtqsipdrepjw.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdnaHhldmRjcXRxc2lwZHJlcGp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxODY0OTIsImV4cCI6MjExMTc2MjQ5Mn0.4cdWb2Fc8bstieZh0WRxAO3PI0ubrbMFfKaiJq62gP0',
  // Username dipetakan ke email dengan domain ini, mis. "ali" -> ali@ponselia.app
  // (tidak ada email yang dikirim; ini hanya format yang diminta Supabase)
  EMAIL_DOMAIN: 'ponselia.app',
  NAMA_TOKO: 'Ponselia'
};

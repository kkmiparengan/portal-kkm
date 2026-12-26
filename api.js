const GAS_API_URL = "https://script.google.com/macros/s/AKfycbwCA4qn25IZDHRD-oIeFz7fZJiICa2W2PK4PF4tLSABCaL61aBv4c5QjMf2mdlTamIv/exec";

function getTenantId() {
  try { return localStorage.getItem('KKM_TENANT_ID') || ''; } catch (e) { return ''; }
}

function getNamaLembaga() {
  try { return localStorage.getItem('KKM_NAMA') || ''; } catch (e) { return ''; }
}

// Cek apakah sudah login; jika belum, lempar kembali ke index.html
function wajibLogin() {
  if (!getTenantId()) {
    window.location.href = 'index.html';
  }
}

// Fungsi pengganti google.script.run untuk semua halaman di hosting
async function callBackend(namaFungsi, args) {
  const res = await fetch(GAS_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      action: 'runTenantAction',
      tenantId: getTenantId(),
      args: [namaFungsi, Array.isArray(args) ? args : []]
    })
  });
  const json = await res.json();
  if (!json.ok) {
    throw new Error(json.error || 'Terjadi kesalahan pada server.');
  }
  return json.data;
}
// Véndeme — Supabase client & helpers

const _sb = window.supabase.createClient(
  'https://ulftntpeivbdspcjcelk.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsZnRudHBlaXZiZHNwY2pjZWxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkzODg1NTUsImV4cCI6MjA5NDk2NDU1NX0.a4-4Ryyhuo96cqACI-IxENCgd5rtgk6SrHIsUjZPeus'
);

// Cache populated by fetchProductos so DetallePage can find products without
// a second round-trip if the home page was visited first.
window.__dbProducts = [];

function _timeAgo(iso) {
  if (!iso) return '';
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60) return `Hace ${Math.max(1, m)} ${m === 1 ? 'minuto' : 'minutos'}`;
  const h = Math.floor(m / 60);
  if (h < 24) return `Hace ${h} ${h === 1 ? 'hora' : 'horas'}`;
  const d = Math.floor(h / 24);
  if (d < 7) return `Hace ${d} ${d === 1 ? 'día' : 'días'}`;
  return `Hace ${Math.floor(d / 7)} semanas`;
}

function _normalize(p) {
  const fotos = (p.fotos_productos || [])
    .slice()
    .sort((a, b) => a.orden - b.orden)
    .map(f => f.url);
  return {
    id: 'db-' + p.id,
    _dbId: p.id,
    titulo: p.titulo || 'Sin título',
    precio: p.precio_a_consultar ? null : (p.precio ?? null),
    cat: p.categoria || 'otros',
    seller: 'u1',   // fallback to a mock seller (auth integration would replace this)
    ciudad: p.ubicacion || 'Argentina',
    fecha: _timeAgo(p.created_at),
    descripcion: p.descripcion || '',
    condicion: p.precio_a_consultar ? 'A consultar' : 'Publicado',
    _fotos: fotos,
    _isDB: true,
    _contactoWhatsapp: p.contacto_whatsapp || null,
    _contactoEmail: p.contacto_email || null,
  };
}

async function fetchProductos() {
  const { data, error } = await _sb
    .from('productos')
    .select('*, fotos_productos(url, orden)')
    .order('created_at', { ascending: false });
  if (error) { console.error('[supabase] fetchProductos:', error.message); return []; }
  const normalized = (data || []).map(_normalize);
  window.__dbProducts = normalized;
  return normalized;
}

async function fetchProductoById(dbId) {
  const cached = (window.__dbProducts || []).find(p => p._dbId === dbId);
  if (cached) return cached;
  const { data, error } = await _sb
    .from('productos')
    .select('*, fotos_productos(url, orden)')
    .eq('id', dbId)
    .single();
  if (error || !data) { console.error('[supabase] fetchProductoById:', error?.message); return null; }
  return _normalize(data);
}

function _dataURLtoBlob(dataURL) {
  const [header, b64] = dataURL.split(',');
  const mime = header.match(/:(.*?);/)[1];
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

async function saveProducto(form) {
  // 1. Insert row in productos
  const { data: prod, error: prodErr } = await _sb
    .from('productos')
    .insert({
      titulo:             form.titulo,
      descripcion:        form.descripcion,
      precio:             form.aConsultar ? null : Number(form.precio),
      precio_a_consultar: form.aConsultar,
      categoria:          form.cat,
      ubicacion:          form.ciudad,
      contacto_whatsapp:  form.contacto.whatsapp || null,
      contacto_email:     form.contacto.email    || null,
    })
    .select()
    .single();

  if (prodErr) throw prodErr;

  // 2. Upload each photo to Storage → insert fotos_productos
  const BUCKET = 'fotos-productos';
  for (let i = 0; i < form.fotos.length; i++) {
    try {
      const blob = _dataURLtoBlob(form.fotos[i].url);
      const ext  = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
      const path = `${prod.id}/${i}.${ext}`;

      const { error: upErr } = await _sb.storage
        .from(BUCKET)
        .upload(path, blob, { contentType: blob.type, upsert: true });

      if (upErr) { console.warn(`[supabase] foto ${i} upload:`, upErr.message); continue; }

      const { data: { publicUrl } } = _sb.storage.from(BUCKET).getPublicUrl(path);

      await _sb.from('fotos_productos').insert({
        producto_id: prod.id,
        url:         publicUrl,
        orden:       i,
      });
    } catch (e) {
      console.error(`[supabase] foto ${i} error:`, e);
    }
  }

  return prod;
}

Object.assign(window, {
  supabaseClient:    _sb,
  fetchProductos,
  fetchProductoById,
  saveProducto,
});

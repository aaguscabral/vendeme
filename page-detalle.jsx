// Véndeme — Detalle de producto

function DetallePage({ id }) {
  const isDB = id && id.startsWith('db-');
  const [dbProduct, setDbProduct] = useState(
    isDB ? (window.__dbProducts || []).find(p => p.id === id) || null : null
  );
  const [dbLoading, setDbLoading] = useState(isDB && !dbProduct);

  useEffect(() => {
    if (!isDB) return;
    if (dbProduct) { setDbLoading(false); return; }
    fetchProductoById(id.slice(3)).then(p => { setDbProduct(p); setDbLoading(false); });
  }, [id]);

  const product = isDB ? dbProduct : productById(id);
  const seller  = product
    ? (product._isDB
        ? { id: 'db', nombre: 'Vendedor', ciudad: product.ciudad, desde: '2026', rating: 5.0, ventas: 0, bio: '' }
        : sellerById(product.seller))
    : null;

  const { favs, toggle: toggleFav } = useFavorites();
  const toast = useToast();
  const [activePhoto, setActivePhoto] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  if (dbLoading) {
    return (
      <main className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--muted)' }}>
          <svg className="spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="12" cy="12" r="9" opacity="0.3"/><path d="M21 12a9 9 0 0 0-9-9"/>
          </svg>
          Cargando publicación…
        </span>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="container" style={{ padding: '80px 24px' }}>
        <div className="empty-state">
          <h3>Producto no encontrado</h3>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Volver al inicio</button>
        </div>
      </main>
    );
  }

  // For DB products use real photos; for mock products use 4 placeholder slots
  const photos = product._fotos && product._fotos.length > 0
    ? product._fotos.map((_, i) => i)
    : [0, 1, 2, 3];

  const similares = PRODUCTS
    .filter(p => p.cat === product.cat && p.id !== product.id)
    .slice(0, 4);

  return (
    <main>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '20px 0', fontSize: 13, color: 'var(--muted)' }}>
          <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Inicio</span>
          <Icon name="chevronRight" size={12}/>
          <span onClick={() => navigate(`/cat/${product.cat}`)} style={{ cursor: 'pointer' }}>{categoryById(product.cat).label}</span>
          <Icon name="chevronRight" size={12}/>
          <span style={{ color: 'var(--ink-2)' }}>{product.titulo}</span>
        </div>

        <div className="detalle">
          {/* Gallery */}
          <div className="gallery">
            <div className="gallery-main" onClick={() => setZoomOpen(true)}>
              <ProductImage
                product={{ ...product, id: product.id + '-' + activePhoto, _fotos: undefined }}
                src={product._fotos?.[activePhoto]}
                aspect="4/3"
              />
              <button className="zoom-close" style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.5)', color: 'white' }} onClick={(e) => { e.stopPropagation(); setZoomOpen(true); }} aria-label="Ampliar">
                <Icon name="zoom" size={18}/>
              </button>
            </div>
            <div className="gallery-thumbs">
              {photos.map(i => (
                <div
                  key={i}
                  className={`gallery-thumb ${activePhoto === i ? 'is-active' : ''}`}
                  onClick={() => setActivePhoto(i)}
                >
                  <ProductImage
                    product={{ ...product, id: product.id + '-thumb-' + i, _fotos: undefined }}
                    src={product._fotos?.[i]}
                    aspect="1/1"
                    label={false}
                  />
                </div>
              ))}
              {!product._isDB && (
                <div
                  className="gallery-thumb"
                  style={{ background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 11, fontFamily: 'var(--font-mono)' }}
                >
                  +12
                </div>
              )}
            </div>
          </div>

          {/* Info sticky */}
          <aside className="detalle-info">
            <div className="detalle-cat">{categoryById(product.cat).label} · {product.condicion}</div>
            <h1 className="detalle-title">{product.titulo}</h1>
            <div className="detalle-precio">{formatPrecio(product.precio)}</div>

            <div className="detalle-meta-row">
              <span><Icon name="mapPin" size={14}/> {product.ciudad}</span>
              <span><Icon name="clock" size={14}/> {product.fecha}</span>
              <span><Icon name="eye" size={14}/> {product._isDB ? 1 : Math.floor(parseInt(product.id.slice(1)) * 23.7) + 42} vistas</span>
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <ContactButton seller={seller} product={product}/>
              </div>
              <button
                className="btn btn-ghost"
                onClick={() => { toggleFav(product.id); toast(favs.has(product.id) ? 'Quitado de favoritos' : 'Guardado en favoritos'); }}
                style={{ width: 52, height: 52, padding: 0, borderRadius: '50%' }}
                aria-label="Favorito"
              >
                <Icon name={favs.has(product.id) ? 'heartFill' : 'heart'} size={18} stroke={2} style={{ color: favs.has(product.id) ? 'var(--primary)' : undefined }}/>
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => toast('Enlace copiado')}
                style={{ width: 52, height: 52, padding: 0, borderRadius: '50%' }}
                aria-label="Compartir"
              >
                <Icon name="share" size={18}/>
              </button>
            </div>

            {/* Seller card */}
            <div
              className="detalle-seller"
              onClick={() => !product._isDB && navigate(`/u/${seller.id}`)}
              style={{ cursor: product._isDB ? 'default' : 'pointer' }}
            >
              <Avatar seller={seller} size={48}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5, marginBottom: 2 }}>{seller.nombre}</div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 12, color: 'var(--muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Icon name="starFill" size={12} style={{ color: '#FFB400' }}/>
                    {seller.rating}
                  </span>
                  {!product._isDB && (
                    <>
                      <span>·</span>
                      <span>{seller.ventas} ventas</span>
                      <span>·</span>
                      <span>Desde {seller.desde}</span>
                    </>
                  )}
                </div>
              </div>
              {!product._isDB && <Icon name="chevronRight" size={16}/>}
            </div>

            {/* Description */}
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, letterSpacing: '-0.02em', margin: '20px 0 10px' }}>Descripción</h3>
            <p className="detalle-desc">{product.descripcion}</p>

            {/* Safety tip */}
            <div style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: 16, fontSize: 13, color: 'var(--ink-2)', display: 'flex', gap: 12, marginTop: 16 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon name="badge" size={16}/>
              </div>
              <div>
                <strong>Comprá seguro.</strong> Coordiná entregas en lugares públicos y revisá el producto antes de pagar.
              </div>
            </div>
          </aside>
        </div>

        {/* Similares */}
        {similares.length > 0 && (
          <section className="section" style={{ paddingTop: 48 }}>
            <div className="section-head">
              <div>
                <div className="section-eyebrow">También te puede interesar</div>
                <h2 className="section-title">Similares en {categoryById(product.cat).label}</h2>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/cat/${product.cat}`)}>
                Ver todo <Icon name="chevronRight" size={14}/>
              </button>
            </div>
            <div className="product-grid">
              {similares.map(p => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isFav={favs.has(p.id)}
                  onFav={toggleFav}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Zoom modal */}
      {zoomOpen && (
        <div className="zoom-modal" onClick={() => setZoomOpen(false)}>
          <button className="zoom-close" onClick={(e) => { e.stopPropagation(); setZoomOpen(false); }} aria-label="Cerrar">
            <Icon name="close" size={20}/>
          </button>
          <button
            className="zoom-nav prev"
            onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto - 1 + photos.length) % photos.length); }}
            aria-label="Anterior"
          >
            <Icon name="chevronLeft" size={22}/>
          </button>
          <button
            className="zoom-nav next"
            onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto + 1) % photos.length); }}
            aria-label="Siguiente"
          >
            <Icon name="chevronRight" size={22}/>
          </button>
          <div className="zoom-modal-img" onClick={e => e.stopPropagation()}>
            <ProductImage
              product={{ ...product, id: product.id + '-z-' + activePhoto, _fotos: undefined }}
              src={product._fotos?.[activePhoto]}
              aspect="4/3"
            />
          </div>
          <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', color: 'white', fontFamily: 'var(--font-mono)', fontSize: 12, letterSpacing: '0.06em' }}>
            {activePhoto + 1} / {photos.length}
          </div>
        </div>
      )}
    </main>
  );
}

Object.assign(window, { DetallePage });

// Véndeme — Home page

function HomePage() {
  const route = useRoute();
  const { favs, toggle: toggleFav } = useFavorites();
  const [activeCat, setActiveCat] = useState(route.cat || 'all');
  const [searchQ, setSearchQ] = useState(route.q || '');
  const [visible, setVisible] = useState(12);
  const [loading, setLoading] = useState(false);
  const sentinelRef = useRef(null);

  // DB products — fetched once on mount, prepended to the mock catalogue
  const [dbProducts, setDbProducts] = useState(window.__dbProducts || []);
  const [dbLoading, setDbLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchProductos().then(ps => {
      if (alive) { setDbProducts(ps); setDbLoading(false); }
    });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (route.cat) setActiveCat(route.cat);
    if (route.q != null) setSearchQ(route.q || '');
    setVisible(12);
  }, [route.cat, route.q]);

  // DB products first, mock products as fill so the grid always looks populated
  const allProducts = useMemo(() => [...dbProducts, ...PRODUCTS], [dbProducts]);

  // Filter products
  const filtered = useMemo(() => {
    let list = allProducts;
    if (activeCat !== 'all') list = list.filter(p => p.cat === activeCat);
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase();
      list = list.filter(p =>
        p.titulo.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        (categoryById(p.cat)?.label || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [allProducts, activeCat, searchQ]);

  // Infinite scroll
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && visible < filtered.length && !loading) {
        setLoading(true);
        setTimeout(() => {
          setVisible(v => Math.min(v + 8, filtered.length));
          setLoading(false);
        }, 600);
      }
    }, { rootMargin: '200px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible, filtered.length, loading]);

  const onHeroSearch = (e) => {
    e.preventDefault();
    const v = e.target.q.value.trim();
    if (v) navigate(`/buscar/${encodeURIComponent(v)}`);
  };

  const showHero = !route.q && !route.cat;

  return (
    <main>
      {showHero && <Hero onSearch={onHeroSearch}/>}

      {/* Category icons row */}
      {showHero && (
        <section className="section" style={{ paddingTop: 8, paddingBottom: 24 }}>
          <div className="container">
            <div className="section-eyebrow">Explorá por categoría</div>
            <div className="cat-row">
              {CATEGORIES.map(c => (
                <CategoryChip
                  key={c.id}
                  cat={c}
                  vertical
                  onClick={() => navigate(`/cat/${c.id}`)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products */}
      <section className="section" style={{ paddingTop: showHero ? 32 : 16 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-eyebrow">
                {searchQ ? 'Resultados' : activeCat !== 'all' ? categoryById(activeCat).label : 'Recién publicados'}
              </div>
              <h2 className="section-title">
                {searchQ ? <>"{searchQ}"</> :
                 activeCat !== 'all' ? `Productos en ${categoryById(activeCat).label}` :
                 'Lo último en Véndeme'}
              </h2>
              <p className="section-subtitle" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {filtered.length} {filtered.length === 1 ? 'publicación' : 'publicaciones'} activas
                {dbLoading && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)', fontWeight: 400 }}>
                    <svg className="spin" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="9" opacity="0.3"/><path d="M21 12a9 9 0 0 0-9-9"/>
                    </svg>
                    Actualizando…
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Filter chips */}
          <div className="filter-row no-scrollbar" style={{ marginBottom: 24 }}>
            <button
              className={`cat-chip ${activeCat === 'all' ? 'is-active' : ''}`}
              onClick={() => { setActiveCat('all'); navigate('/'); }}
              type="button"
            >Todas</button>
            {CATEGORIES.map(c => (
              <CategoryChip
                key={c.id}
                cat={c}
                active={activeCat === c.id}
                onClick={() => { setActiveCat(c.id); navigate(`/cat/${c.id}`); }}
              />
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h3>Sin resultados</h3>
              <p>No encontramos publicaciones que coincidan con tu búsqueda.</p>
              <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={() => navigate('/')}>
                Ver todo
              </button>
            </div>
          ) : (
            <>
              <div className="product-grid">
                {filtered.slice(0, visible).map((p, i) => (
                  <div key={p.id} className="fade-in" style={{ animationDelay: `${(i % 8) * 30}ms` }}>
                    <ProductCard
                      product={p}
                      isFav={favs.has(p.id)}
                      onFav={toggleFav}
                    />
                  </div>
                ))}
              </div>

              {visible < filtered.length && (
                <div ref={sentinelRef} className="infinite-loader">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                  Cargando más publicaciones…
                </div>
              )}
              {visible >= filtered.length && filtered.length > 8 && (
                <div className="muted" style={{ textAlign: 'center', padding: '32px 0', fontSize: 13 }}>
                  <span style={{ fontWeight: 500 }}>
                    Llegaste al final · {filtered.length} publicaciones
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA strip */}
      {showHero && (
        <section style={{ padding: '24px 0' }}>
          <div className="container">
            <div className="cta-strip">
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.005em', color: 'var(--primary)', marginBottom: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: 2, background: 'currentColor', transform: 'rotate(45deg)' }}></span>
                  Publicá gratis · Sin comisiones
                </div>
                <h2>¿Tenés algo para vender? <span className="accent">Subilo en 2 minutos.</span></h2>
                <p>Sin intermediarios, sin comisiones, sin vueltas. Vos publicás, el comprador te escribe directo.</p>
                <button className="btn btn-primary btn-xl" onClick={() => navigate('/publicar')}>
                  <Icon name="plus" size={18} stroke={2.4}/> Publicá tu producto
                </button>
              </div>
              <div className="cta-steps">
                <div className="cta-step">
                  <div className="cta-step-num">01</div>
                  <div className="cta-step-body">
                    <strong>Subí fotos</strong>
                    Hasta 5 imágenes. Drag & drop o desde tu celular.
                  </div>
                </div>
                <div className="cta-step">
                  <div className="cta-step-num">02</div>
                  <div className="cta-step-body">
                    <strong>Poné precio</strong>
                    En pesos, en dólares o "a consultar". Vos decidís.
                  </div>
                </div>
                <div className="cta-step">
                  <div className="cta-step-num">03</div>
                  <div className="cta-step-body">
                    <strong>Recibí mensajes</strong>
                    El comprador te escribe por WhatsApp, email o teléfono.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function Hero({ onSearch }) {
  const heroProducts = [PRODUCTS[6], PRODUCTS[20], PRODUCTS[2]]; // iPhone, bici, vestido
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.005em', color: 'var(--primary)', marginBottom: 16, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: 2, background: 'currentColor', transform: 'rotate(45deg)' }}></span>
            Marketplace self-service de Latinoamérica
          </div>
          <h1 className="hero-title">
            Publicá,<br/>
            vendé,<br/>
            <span className="underline">listo</span><span className="accent">.</span>
          </h1>
          <p className="hero-tagline">
            Subí lo que quieras vender en menos de dos minutos. Sin comisiones, sin intermediarios, sin vueltas raras.
          </p>
          <form className="hero-search" onSubmit={onSearch}>
            <Icon name="search" size={20}/>
            <input name="q" placeholder="Buscá una zapatilla, un iPhone, una bici…"/>
            <button type="submit" className="btn btn-primary btn-lg">Buscar</button>
          </form>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <div className="hero-meta-num">{PRODUCTS.length}+</div>
              <div className="hero-meta-label">Publicaciones activas</div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-num">{SELLERS.length * 47}</div>
              <div className="hero-meta-label">Vendedores</div>
            </div>
            <div className="hero-meta-item">
              <div className="hero-meta-num">$0</div>
              <div className="hero-meta-label">Comisión por venta</div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card hero-card-1">
            <ProductImage product={heroProducts[0]} height={250}/>
          </div>
          <div className="hero-card hero-card-2">
            <ProductImage product={heroProducts[1]} height={280}/>
          </div>
          <div className="hero-card hero-card-3">
            <ProductImage product={heroProducts[2]} height={280}/>
          </div>
          <div className="hero-sticker hero-sticker-1 mono">$ 580.000</div>
          <div className="hero-sticker hero-sticker-2">¡Nuevo!</div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { HomePage, Hero });

// Véndeme — Perfil del vendedor

function PerfilPage({ id }) {
  const seller = sellerById(id);
  const { favs, toggle: toggleFav } = useFavorites();
  const [tab, setTab] = useState('activas');

  if (!seller) {
    return (
      <main className="container" style={{ padding: '80px 24px' }}>
        <div className="empty-state">
          <h3>Vendedor no encontrado</h3>
          <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Volver al inicio</button>
        </div>
      </main>
    );
  }

  const productos = productsBySeller(seller.id);

  return (
    <main>
      <div className="perfil-header">
        <div className="container">
          <div className="perfil-inner">
            <Avatar seller={seller} size={120}/>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600, letterSpacing: '-0.005em', color: 'var(--primary)', marginBottom: 8, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 7, height: 7, borderRadius: 2, background: 'currentColor', transform: 'rotate(45deg)' }}></span>
                Miembro desde {seller.desde}
              </div>
              <h1 className="perfil-name">{seller.nombre}</h1>
              <div className="perfil-meta">
                <span><Icon name="mapPin" size={14}/> {seller.ciudad}</span>
                <span><Icon name="starFill" size={14} style={{ color: '#FFB400' }}/> {seller.rating} · {seller.ventas} ventas</span>
                <span><Icon name="check" size={14}/> Identidad verificada</span>
              </div>
              <p style={{ marginTop: 16, fontSize: 15, color: 'var(--ink-2)', maxWidth: 540, lineHeight: 1.5 }}>
                {seller.bio}
              </p>
            </div>
            <div className="perfil-stats">
              <div className="perfil-stat">
                <div className="perfil-stat-num">{productos.length}</div>
                <div className="perfil-stat-label">Activas</div>
              </div>
              <div className="perfil-stat">
                <div className="perfil-stat-num">{seller.ventas}</div>
                <div className="perfil-stat-label">Ventas</div>
              </div>
              <div className="perfil-stat">
                <div className="perfil-stat-num">{seller.rating}</div>
                <div className="perfil-stat-label">Calificación</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
            <button className="btn btn-primary">
              <Icon name="whatsapp" size={16}/> Contactar
            </button>
            <button className="btn btn-ghost">
              <Icon name="heart" size={16}/> Seguir vendedor
            </button>
            <button className="btn btn-ghost">
              <Icon name="share" size={16}/> Compartir perfil
            </button>
            <button className="btn btn-ghost" style={{ marginLeft: 'auto' }}>
              <Icon name="flag" size={16}/> Reportar
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="tab-row" style={{ paddingLeft: 0, paddingRight: 0, marginBottom: 24 }}>
          <button className={`tab ${tab === 'activas' ? 'is-active' : ''}`} onClick={() => setTab('activas')}>
            Publicaciones activas <span className="mono" style={{ marginLeft: 4, opacity: 0.6 }}>{productos.length}</span>
          </button>
          <button className={`tab ${tab === 'vendidas' ? 'is-active' : ''}`} onClick={() => setTab('vendidas')}>
            Vendidas <span className="mono" style={{ marginLeft: 4, opacity: 0.6 }}>{seller.ventas}</span>
          </button>
          <button className={`tab ${tab === 'reseñas' ? 'is-active' : ''}`} onClick={() => setTab('reseñas')}>
            Reseñas
          </button>
        </div>

        {tab === 'activas' && (
          productos.length > 0 ? (
            <section style={{ paddingBottom: 60 }}>
              <div className="product-grid">
                {productos.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    isFav={favs.has(p.id)}
                    onFav={toggleFav}
                  />
                ))}
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <h3>Sin publicaciones activas</h3>
              <p>{seller.nombre.split(' ')[0]} todavía no publicó nada.</p>
            </div>
          )
        )}

        {tab === 'vendidas' && (
          <div className="empty-state">
            <h3>Historial privado</h3>
            <p>Los vendedores eligen si muestran sus ventas pasadas o no.</p>
          </div>
        )}

        {tab === 'reseñas' && (
          <section style={{ paddingBottom: 60, display: 'grid', gap: 14, gridTemplateColumns: 'repeat(2, 1fr)' }}>
            {MOCK_RESEÑAS.slice(0, 6).map((r, i) => (
              <div key={i} className="card" style={{ padding: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: `oklch(0.72 0.12 ${(i * 73) % 360})`, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13 }}>
                    {r.nombre.slice(0, 2)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{r.nombre}</div>
                    <div style={{ display: 'flex', gap: 1, color: '#FFB400' }}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Icon key={j} name={j < r.estrellas ? 'starFill' : 'star'} size={12}/>
                      ))}
                    </div>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>{r.fecha}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--ink-2)', margin: 0 }}>{r.texto}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

const MOCK_RESEÑAS = [
  { nombre: 'Pablo G.',    estrellas: 5, fecha: 'Hace 3 días',   texto: 'Buenísima la transacción. Llegué, vi el producto, todo como en las fotos. Recomendado.' },
  { nombre: 'Laura M.',    estrellas: 5, fecha: 'Hace 1 semana', texto: 'Súper amable, respondió todas mis preguntas. El producto estaba impecable. 10/10.' },
  { nombre: 'Federico R.', estrellas: 4, fecha: 'Hace 2 semanas',texto: 'Todo bien, llegó un poco tarde a la cita pero el producto estaba perfecto.' },
  { nombre: 'Carolina V.', estrellas: 5, fecha: 'Hace 3 semanas',texto: 'Transparente con el estado del producto. Negociamos un poco el precio sin drama.' },
  { nombre: 'Sebastián T.',estrellas: 5, fecha: 'Hace 1 mes',    texto: 'Volvería a comprarle. Sin vueltas, derecho viejo.' },
  { nombre: 'Agustina B.', estrellas: 5, fecha: 'Hace 1 mes',    texto: 'Me ayudó a llevar la cosa al auto, súper copado. Producto como lo describió.' },
];

Object.assign(window, { PerfilPage });

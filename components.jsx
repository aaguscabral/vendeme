// Véndeme — componentes compartidos

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// ============ NAVIGATION ============
// Hash-based router: #/ | #/publicar | #/p/:id | #/u/:id

function parseRoute(hash) {
  const h = (hash || window.location.hash).replace(/^#/, '') || '/';
  const parts = h.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'home' };
  if (parts[0] === 'publicar') return { name: 'publicar' };
  if (parts[0] === 'p' && parts[1]) return { name: 'detalle', id: parts[1] };
  if (parts[0] === 'u' && parts[1]) return { name: 'perfil', id: parts[1] };
  if (parts[0] === 'cat' && parts[1]) return { name: 'home', cat: parts[1] };
  if (parts[0] === 'buscar') return { name: 'home', q: decodeURIComponent(parts[1] || '') };
  return { name: 'home' };
}

function navigate(path) {
  window.location.hash = path;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function useRoute() {
  const [route, setRoute] = useState(() => parseRoute());
  useEffect(() => {
    const onHash = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

// ============ LOGO ============
function Logo({ size = 26, onClick }) {
  return (
    <div
      className="logo"
      style={{ fontSize: size }}
      onClick={onClick || (() => navigate('/'))}
      role="button"
      aria-label="Véndeme · Inicio"
    >
      véndeme<span className="logo-dot" style={{ width: size * 0.38, height: size * 0.38 }}></span>
    </div>
  );
}

// ============ ICONS ============
// Simple stroke icons — no emoji, no AI slop
const Icon = ({ name, size = 18, stroke = 1.6, ...rest }) => {
  const props = {
    width: size, height: size, viewBox: "0 0 24 24",
    fill: "none", stroke: "currentColor", strokeWidth: stroke,
    strokeLinecap: "round", strokeLinejoin: "round",
    ...rest,
  };
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    heart: <path d="M12 21s-7-4.5-9.5-9.5C.5 7 5 3 8.5 5 10.5 6 12 8 12 8s1.5-2 3.5-3c3.5-2 8 2 6 6.5C19 16.5 12 21 12 21z"/>,
    heartFill: <path d="M12 21s-7-4.5-9.5-9.5C.5 7 5 3 8.5 5 10.5 6 12 8 12 8s1.5-2 3.5-3c3.5-2 8 2 6 6.5C19 16.5 12 21 12 21z" fill="currentColor"/>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/></>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    upload: <><path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M20 16v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3"/></>,
    close: <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
    chevronLeft: <path d="m15 18-6-6 6-6"/>,
    chevronRight: <path d="m9 6 6 6-6 6"/>,
    chevronDown: <path d="m6 9 6 6 6-6"/>,
    mapPin: <><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>,
    whatsapp: <><path d="M3 21l1.5-5.5A8.5 8.5 0 1 1 12 20.5"/><path d="M8 11.5c.6 1.7 2 3 3.5 3.5 1 .3 1.7-.3 2-1l-1.5-.8c-.4-.2-.7.2-1 .4-.4-.2-1-.5-1.4-1.2s-.7-1.4-.7-1.4c.2-.3.6-.6.4-1l-.8-1.5c-.7.3-1.3 1-1 2z"/></>,
    star: <path d="m12 17.3-5.3 3.1 1.4-6L3.5 10l6.1-.5L12 4l2.4 5.5 6.1.5-4.6 4.4 1.4 6z"/>,
    starFill: <path d="m12 17.3-5.3 3.1 1.4-6L3.5 10l6.1-.5L12 4l2.4 5.5 6.1.5-4.6 4.4 1.4 6z" fill="currentColor" stroke="none"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    share: <><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8 11 8-4"/><path d="m8 13 8 4"/></>,
    flag: <><path d="M4 21V4"/><path d="M4 4h12l-2 4 2 4H4"/></>,
    check: <path d="m5 12 5 5L20 7"/>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7z"/><path d="m22 2-11 11"/></>,
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    list: <><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></>,
    filter: <path d="M3 5h18l-7 9v6l-4-2v-4L3 5z"/>,
    menu: <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>,
    sliders: <><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="10" r="2"/><circle cx="20" cy="14" r="2"/></>,
    zoom: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M11 8v6"/><path d="M8 11h6"/></>,
    eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
    badge: <><path d="M12 2 14.5 8 21 9 16 13.5 17.5 20 12 17 6.5 20 8 13.5 3 9l6.5-1z" /></>,
  };
  return <svg {...props}>{paths[name]}</svg>;
};

// ============ CATEGORY ART ============
// Simple geometric illustrations per category — no SVG complexity
function CategoryArt({ cat, size = 56 }) {
  const c = categoryById(cat) || CATEGORIES[0];
  const bg = `oklch(0.95 0.05 ${c.hue})`;
  const fg = `oklch(0.55 0.16 ${c.hue})`;
  const ac = `oklch(0.7 0.14 ${c.hue2})`;
  const shapes = {
    ropa:      <><rect x="14" y="16" width="28" height="30" rx="3" fill={fg}/><circle cx="28" cy="14" r="6" fill={ac}/></>,
    electro:   <><rect x="10" y="18" width="36" height="22" rx="3" fill={fg}/><rect x="22" y="42" width="12" height="3" rx="1" fill={ac}/></>,
    hogar:     <><path d="M10 30 L28 14 L46 30 L46 46 L10 46 Z" fill={fg}/><rect x="24" y="34" width="8" height="12" fill={ac}/></>,
    vehiculos: <><rect x="6" y="26" width="44" height="14" rx="3" fill={fg}/><circle cx="16" cy="42" r="5" fill={ac}/><circle cx="40" cy="42" r="5" fill={ac}/></>,
    servicios: <><circle cx="28" cy="28" r="14" fill={fg}/><path d="M22 28 L26 32 L34 24" stroke={ac} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    otros:     <><rect x="12" y="12" width="14" height="14" rx="2" fill={fg}/><rect x="30" y="12" width="14" height="14" rx="2" fill={ac}/><circle cx="19" cy="40" r="8" fill={ac}/><polygon points="37,32 45,48 29,48" fill={fg}/></>,
  };
  return (
    <svg viewBox="0 0 56 56" width={size} height={size} style={{ background: bg, borderRadius: 14 }}>
      {shapes[c.id] || shapes.otros}
    </svg>
  );
}

// ============ PRODUCT IMAGE PLACEHOLDER ============
// Warm gradient by category + monospace label; shows real photo when available.
function ProductImage({ product, src, height = 220, aspect, label = true, rounded = 0 }) {
  const c = categoryById(product.cat) || CATEGORIES[0];
  const bgA = `oklch(0.78 0.13 ${c.hue})`;
  const bgB = `oklch(0.62 0.16 ${c.hue2})`;
  const style = {
    background: `linear-gradient(135deg, ${bgA}, ${bgB})`,
    height: aspect ? undefined : height,
    aspectRatio: aspect,
    borderRadius: rounded,
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 14,
    color: 'rgba(255,255,255,0.96)',
  };
  // Use explicit src or the first real photo from a DB product (_fotos injected by supabase.js)
  const imgSrc = src || (product._fotos && product._fotos[0]);
  if (imgSrc) {
    return (
      <div style={{ ...style, background: '#111' }}>
        <img src={imgSrc} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}/>
      </div>
    );
  }
  return (
    <div style={style}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18, mixBlendMode: 'overlay' }} aria-hidden="true">
        <defs>
          <pattern id={`stripes-${product.id}`} patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="14" stroke="white" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#stripes-${product.id})`}/>
      </svg>
      {label && (
        <div style={{
          position: 'relative',
          fontFamily: 'var(--font-body)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '-0.005em',
          background: 'rgba(0,0,0,0.32)',
          padding: '5px 10px',
          borderRadius: 6,
          backdropFilter: 'blur(8px)',
        }}>
          {product.titulo.length > 28 ? product.titulo.slice(0, 26) + '…' : product.titulo}
        </div>
      )}
    </div>
  );
}

// ============ HEART / FAVORITES ============
function useFavorites() {
  const [favs, setFavs] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem('vendeme.favs') || '[]')); }
    catch { return new Set(); }
  });
  const toggle = useCallback((id) => {
    setFavs(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      localStorage.setItem('vendeme.favs', JSON.stringify([...next]));
      return next;
    });
  }, []);
  return { favs, toggle };
}

// ============ TOASTS ============
const ToastContext = React.createContext(null);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(t => [...t, { id, msg }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600);
  }, []);
  return (
    <ToastContext.Provider value={push}>
      {children}
      <div className="toast-stack">
        {toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}
      </div>
    </ToastContext.Provider>
  );
}
const useToast = () => React.useContext(ToastContext);

// ============ PRODUCT CARD ============
function ProductCard({ product, onFav, isFav, compact = false }) {
  const seller = sellerById(product.seller);
  return (
    <div
      className="product-card card"
      onClick={() => navigate(`/p/${product.id}`)}
      role="button"
    >
      <div style={{ position: 'relative' }}>
        <ProductImage product={product} height={compact ? 180 : 220}/>
        <button
          className="fav-btn"
          onClick={(e) => { e.stopPropagation(); onFav?.(product.id); }}
          aria-label={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Icon name={isFav ? 'heartFill' : 'heart'} size={18} stroke={2}/>
        </button>
      </div>
      <div style={{ padding: '14px 14px 16px' }}>
        <div className="mono" style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, marginBottom: 6, letterSpacing: '-0.005em', fontFamily: 'var(--font-body)' }}>
          {categoryById(product.cat).label}
        </div>
        <div style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--ink)', lineHeight: 1.3, marginBottom: 8, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.titulo}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <div className="mono" style={{ fontSize: 17, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            {formatPrecio(product.precio)}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--muted)' }}>
          <Icon name="mapPin" size={12}/>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.ciudad}</span>
          <span style={{ marginLeft: 'auto', opacity: 0.8 }}>{product.fecha}</span>
        </div>
      </div>
    </div>
  );
}

// ============ CATEGORY CHIP ============
function CategoryChip({ cat, active, onClick, vertical }) {
  if (vertical) {
    return (
      <button
        className={`cat-chip-v ${active ? 'is-active' : ''}`}
        onClick={onClick}
        type="button"
      >
        <CategoryArt cat={cat.id} size={64}/>
        <span>{cat.label}</span>
      </button>
    );
  }
  return (
    <button
      className={`cat-chip ${active ? 'is-active' : ''}`}
      onClick={onClick}
      type="button"
    >
      {cat.label}
    </button>
  );
}

// ============ CONTACT BUTTON ============
function ContactButton({ seller, product, variant = 'primary' }) {
  const [open, setOpen] = useState(false);
  const cls = variant === 'primary' ? 'btn btn-primary btn-lg btn-block' : 'btn btn-ghost btn-block';
  return (
    <>
      <button className={cls} onClick={() => setOpen(true)}>
        <Icon name="whatsapp" size={18}/>
        Contactar al vendedor
      </button>
      {open && <ContactModal seller={seller} product={product} onClose={() => setOpen(false)}/>}
    </>
  );
}

function ContactModal({ seller, product, onClose }) {
  const [tab, setTab] = useState('whatsapp');
  const [messages, setMessages] = useState([
    { from: 'seller', text: `¡Hola! Soy ${seller.nombre.split(' ')[0]}. ¿En qué te puedo ayudar?`, time: 'ahora' }
  ]);
  const [draft, setDraft] = useState(`Hola! Me interesa "${product.titulo}". ¿Sigue disponible?`);
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.parentElement?.scrollTo({ top: 9999, behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!draft.trim()) return;
    const myMsg = { from: 'me', text: draft.trim(), time: 'ahora' };
    setMessages(m => [...m, myMsg]);
    setDraft('');
    // Auto-reply simulado
    setTimeout(() => {
      setMessages(m => [...m, { from: 'seller', typing: true }]);
      setTimeout(() => {
        setMessages(m => {
          const replies = [
            'Sí, sigue disponible. ¿Te interesa coordinar para verlo?',
            '¡Hola! Sí, está disponible. ¿Dónde estás vos?',
            'Disponible. Recibo transferencia o efectivo, lo que te quede mejor.',
            'Sí! ¿Querés que te pase más fotos por privado?',
          ];
          const reply = replies[Math.floor(Math.random() * replies.length)];
          return [...m.filter(x => !x.typing), { from: 'seller', text: reply, time: 'ahora' }];
        });
      }, 1400);
    }, 500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} style={{ maxWidth: 460 }}>
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Avatar seller={seller} size={42}/>
            <div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{seller.nombre}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1F8A5B', display: 'inline-block' }}></span>
                En línea
              </div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><Icon name="close" size={18}/></button>
        </div>

        <div className="tab-row">
          {[
            { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp' },
            { id: 'email',    label: 'Email',    icon: 'mail' },
            { id: 'tel',      label: 'Teléfono', icon: 'phone' },
          ].map(t => (
            <button
              key={t.id}
              className={`tab ${tab === t.id ? 'is-active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              <Icon name={t.icon} size={14}/> {t.label}
            </button>
          ))}
        </div>

        {tab === 'whatsapp' && (
          <>
            <div className="chat-window">
              {messages.map((m, i) => (
                m.typing ? (
                  <div key={i} className="bubble seller typing"><span></span><span></span><span></span></div>
                ) : (
                  <div key={i} className={`bubble ${m.from}`}>
                    <div>{m.text}</div>
                    <div className="bubble-time">{m.time}</div>
                  </div>
                )
              ))}
              <div ref={messagesEndRef}/>
            </div>
            <div className="chat-input">
              <input
                ref={inputRef}
                className="input"
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Escribí un mensaje…"
                style={{ borderRadius: 999, padding: '10px 16px' }}
              />
              <button className="btn btn-primary" onClick={send} style={{ width: 44, height: 44, padding: 0, borderRadius: '50%' }}>
                <Icon name="send" size={16}/>
              </button>
            </div>
          </>
        )}
        {tab === 'email' && (
          <div style={{ padding: '24px 20px' }}>
            <div className="field-label" style={{ marginBottom: 6 }}>Email del vendedor</div>
            <div className="mono" style={{ fontSize: 16, padding: '14px 16px', background: 'var(--surface-2)', borderRadius: 12 }}>
              {seller.nombre.toLowerCase().replace(/[^a-z]/g, '.')}@vendeme.lat
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 14 }}>
              Te recomendamos primero acordar por WhatsApp para una respuesta más rápida.
            </div>
          </div>
        )}
        {tab === 'tel' && (
          <div style={{ padding: '24px 20px' }}>
            <div className="field-label" style={{ marginBottom: 6 }}>Teléfono</div>
            <div className="mono" style={{ fontSize: 22, padding: '14px 16px', background: 'var(--surface-2)', borderRadius: 12, fontWeight: 600 }}>
              +54 9 11 {Math.floor(2000 + parseInt(seller.id.slice(1)) * 731) % 10000}-{Math.floor(3000 + parseInt(seller.id.slice(1)) * 1373) % 10000}
            </div>
            <div className="muted" style={{ fontSize: 13, marginTop: 14 }}>
              Horario sugerido: 10 a 21 hs.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============ AVATAR ============
function Avatar({ seller, size = 44 }) {
  const initials = seller.nombre.split(' ').map(p => p[0]).slice(0, 2).join('');
  const hue = (parseInt(seller.id.slice(1)) * 47) % 360;
  return (
    <div style={{
      width: size, height: size,
      borderRadius: '50%',
      background: `linear-gradient(135deg, oklch(0.72 0.14 ${hue}), oklch(0.55 0.16 ${(hue + 30) % 360}))`,
      color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: size * 0.4,
      flexShrink: 0,
      letterSpacing: '-0.02em',
    }}>
      {initials}
    </div>
  );
}

// ============ HEADER ============
function Header({ onSearch }) {
  const [q, setQ] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const route = useRoute();

  useEffect(() => {
    if (route.q) setQ(route.q);
  }, [route.q]);

  const submit = (e) => {
    e?.preventDefault?.();
    const trimmed = q.trim();
    if (trimmed) navigate(`/buscar/${encodeURIComponent(trimmed)}`);
    else navigate('/');
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo/>
        <form className="search-bar" onSubmit={submit}>
          <Icon name="search" size={18}/>
          <input
            className="search-input"
            placeholder="¿Qué estás buscando?"
            value={q}
            onChange={e => setQ(e.target.value)}
          />
          {q && (
            <button type="button" className="icon-btn" onClick={() => { setQ(''); navigate('/'); }} aria-label="Limpiar">
              <Icon name="close" size={14}/>
            </button>
          )}
          <button type="submit" className="btn btn-dark btn-sm" style={{ marginLeft: 6 }}>Buscar</button>
        </form>
        <nav className="header-nav">
          <button className="btn btn-ghost btn-sm" onClick={() => alert('Demo: iniciar sesión')}>Iniciar sesión</button>
          <button className="btn btn-ghost btn-sm" onClick={() => alert('Demo: registrarse')}>Registrarse</button>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('/publicar')}>
            <Icon name="plus" size={14} stroke={2.4}/> Publicar
          </button>
        </nav>
        <button className="header-burger" onClick={() => setMobileOpen(v => !v)} aria-label="Menú">
          <Icon name={mobileOpen ? 'close' : 'menu'} size={22}/>
        </button>
      </div>

      {/* Mobile search */}
      <form className="mobile-search" onSubmit={submit}>
        <Icon name="search" size={16}/>
        <input
          className="search-input"
          placeholder="Buscar productos…"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </form>

      {mobileOpen && (
        <div className="mobile-menu">
          <button className="btn btn-ghost btn-block" onClick={() => alert('Demo: iniciar sesión')}>Iniciar sesión</button>
          <button className="btn btn-ghost btn-block" onClick={() => alert('Demo: registrarse')}>Registrarse</button>
          <button className="btn btn-primary btn-block" onClick={() => { navigate('/publicar'); setMobileOpen(false); }}>
            <Icon name="plus" size={14} stroke={2.4}/> Publicar gratis
          </button>
        </div>
      )}
    </header>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo size={28}/>
            <p className="muted" style={{ fontSize: 13, marginTop: 14, maxWidth: 280 }}>
              Marketplace self-service para Latinoamérica. Publicá lo que quieras vender, gratis, sin intermediarios.
            </p>
          </div>
          <div>
            <div className="footer-title">Véndeme</div>
            <ul className="footer-list">
              <li>Sobre nosotros</li>
              <li>Cómo funciona</li>
              <li>Tarifas</li>
              <li>Trabajá con nosotros</li>
            </ul>
          </div>
          <div>
            <div className="footer-title">Comunidad</div>
            <ul className="footer-list">
              <li>Centro de ayuda</li>
              <li>Seguridad</li>
              <li>Reglas de publicación</li>
              <li>Contacto</li>
            </ul>
          </div>
          <div>
            <div className="footer-title">Categorías</div>
            <ul className="footer-list">
              {CATEGORIES.map(c => <li key={c.id} onClick={() => navigate(`/cat/${c.id}`)}>{c.label}</li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span style={{ fontSize: 12, color: 'var(--muted-2)', fontWeight: 500 }}>
            © 2026 · Hecho en Buenos Aires
          </span>
          <span style={{ fontSize: 12, color: 'var(--muted-2)', fontWeight: 500 }}>
            v1.0 · es-AR · pesos argentinos
          </span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  parseRoute, navigate, useRoute,
  Logo, Icon, CategoryArt, ProductImage, Avatar,
  ProductCard, CategoryChip, ContactButton, ContactModal,
  Header, Footer,
  useFavorites, ToastProvider, useToast,
});

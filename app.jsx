// Véndeme — App shell

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "darkMode": false,
  "primaryColor": "#FF5C1A"
}/*EDITMODE-END*/;

const PRIMARY_OPTIONS = [
  '#FF5C1A', // naranja default
  '#E5306E', // magenta
  '#1F8A5B', // verde
  '#2A6FDB', // azul
];

function App() {
  const route = useRoute();
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply theme & primary color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', t.darkMode ? 'dark' : 'light');
  }, [t.darkMode]);

  useEffect(() => {
    document.documentElement.style.setProperty('--primary', t.primaryColor);
    const c = t.primaryColor;
    document.documentElement.style.setProperty('--primary-deep', shade(c, -18));
    document.documentElement.style.setProperty('--primary-soft', tintFor(c, t.darkMode));
  }, [t.primaryColor, t.darkMode]);

  let page;
  if (route.name === 'publicar') page = <PublicarPage/>;
  else if (route.name === 'detalle') page = <DetallePage id={route.id}/>;
  else if (route.name === 'perfil')  page = <PerfilPage id={route.id}/>;
  else page = <HomePage/>;

  return (
    <ToastProvider>
      <Header/>
      <div key={route.name + (route.id || route.q || route.cat || '')}>
        {page}
      </div>
      <Footer/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Apariencia">
          <TweakToggle
            label="Modo oscuro"
            value={t.darkMode}
            onChange={(v) => setTweak('darkMode', v)}
          />
        </TweakSection>
        <TweakSection label="Color primario">
          <TweakColor
            label="Acento"
            value={t.primaryColor}
            options={PRIMARY_OPTIONS}
            onChange={(v) => setTweak('primaryColor', v)}
          />
        </TweakSection>
        <TweakSection label="Atajos">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <TweakButton label="Ir al inicio" onClick={() => navigate('/')}/>
            <TweakButton label="Publicar producto" onClick={() => navigate('/publicar')}/>
            <TweakButton label="Ver perfil de vendedor" onClick={() => navigate('/u/u3')}/>
            <TweakButton label="Ver detalle" onClick={() => navigate('/p/p07')}/>
          </div>
        </TweakSection>
      </TweaksPanel>
    </ToastProvider>
  );
}

// ============ COLOR UTILS ============
function shade(hex, percent) {
  // Lighten (+) or darken (-) a hex color
  const num = parseInt(hex.replace('#', ''), 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  const amt = percent / 100;
  if (amt < 0) {
    r = Math.max(0, Math.round(r * (1 + amt)));
    g = Math.max(0, Math.round(g * (1 + amt)));
    b = Math.max(0, Math.round(b * (1 + amt)));
  } else {
    r = Math.min(255, Math.round(r + (255 - r) * amt));
    g = Math.min(255, Math.round(g + (255 - g) * amt));
    b = Math.min(255, Math.round(b + (255 - b) * amt));
  }
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}

function tintFor(hex, dark) {
  // Soft tint: very light version of primary
  const num = parseInt(hex.replace('#', ''), 16);
  const r = (num >> 16) & 0xff;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  if (dark) {
    return `rgb(${Math.round(r * 0.18)}, ${Math.round(g * 0.18)}, ${Math.round(b * 0.18)})`;
  }
  return `rgb(${Math.round(r + (255 - r) * 0.86)}, ${Math.round(g + (255 - g) * 0.86)}, ${Math.round(b + (255 - b) * 0.86)})`;
}

// Mount
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);

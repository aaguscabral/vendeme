// Véndeme — Publicar (formulario)

function PublicarPage() {
  const toast = useToast();
  const [form, setForm] = useState({
    titulo: '',
    cat: '',
    descripcion: '',
    precio: '',
    aConsultar: false,
    ciudad: '',
    contacto: { whatsapp: '', email: '', telefono: '' },
    fotos: [], // {url, name}
    condicion: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);

  const setField = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setContacto = (k, v) => setForm(f => ({ ...f, contacto: { ...f.contacto, [k]: v } }));

  // ============ Upload ============
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const onFiles = (fileList) => {
    const files = Array.from(fileList).filter(f => f.type.startsWith('image/'));
    const remaining = 5 - form.fotos.length;
    const toAdd = files.slice(0, remaining);
    toAdd.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setForm(f => {
          if (f.fotos.length >= 5) return f;
          return { ...f, fotos: [...f.fotos, { url: e.target.result, name: file.name }] };
        });
      };
      reader.readAsDataURL(file);
    });
    if (files.length > remaining) {
      toast(`Solo se pueden subir 5 fotos máximo`);
    }
  };

  const removePhoto = (idx) => {
    setForm(f => ({ ...f, fotos: f.fotos.filter((_, i) => i !== idx) }));
  };

  // ============ Validation ============
  const validate = () => {
    const e = {};
    if (!form.titulo.trim()) e.titulo = 'Poné un título';
    else if (form.titulo.length < 6) e.titulo = 'Mínimo 6 caracteres';
    if (!form.cat) e.cat = 'Elegí una categoría';
    if (!form.descripcion.trim()) e.descripcion = 'Contale al comprador qué estás vendiendo';
    else if (form.descripcion.length < 20) e.descripcion = 'Mínimo 20 caracteres';
    if (!form.aConsultar) {
      if (!form.precio) e.precio = 'Indicá un precio o marcá "A consultar"';
      else if (isNaN(Number(form.precio)) || Number(form.precio) <= 0) e.precio = 'Precio inválido';
    }
    if (!form.ciudad.trim()) e.ciudad = 'Indicá tu ciudad';
    if (form.fotos.length === 0) e.fotos = 'Subí al menos una foto';
    const hayContacto = form.contacto.whatsapp || form.contacto.email || form.contacto.telefono;
    if (!hayContacto) e.contacto = 'Dejá al menos un dato de contacto';
    if (form.contacto.email && !/^\S+@\S+\.\S+$/.test(form.contacto.email)) e.email = 'Email inválido';
    if (form.contacto.whatsapp && !/^[\d\s+\-()]{8,}$/.test(form.contacto.whatsapp)) e.whatsapp = 'WhatsApp inválido';
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast('Revisá los datos resaltados');
      return;
    }
    setSubmitting(true);
    try {
      const prod = await saveProducto(form);
      setSuccess({ id: 'db-' + prod.id, titulo: form.titulo });
    } catch (err) {
      console.error('[publicar] error:', err);
      toast('Error al publicar: ' + (err.message || 'Revisá tu conexión'));
    } finally {
      setSubmitting(false);
    }
  };

  // ============ Preload demo ============
  const fillDemo = () => {
    setForm({
      titulo: 'Bicicleta urbana rodado 28 vintage',
      cat: 'vehiculos',
      descripcion: 'Bici urbana rodado 28, estilo vintage. Cuadro de acero, manubrio invertido, asiento de cuero. Funciona perfecto, mantenimiento al día. Ideal para ciudad.',
      precio: '185000',
      aConsultar: false,
      ciudad: 'Palermo, CABA',
      contacto: { whatsapp: '+54 9 11 4567-8901', email: 'demo@vendeme.lat', telefono: '' },
      fotos: [],
      condicion: 'usado-bueno',
    });
    setErrors({});
    toast('Datos demo cargados');
  };

  if (success) {
    return (
      <main className="container" style={{ padding: '80px 0', textAlign: 'center', maxWidth: 600 }}>
        <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'var(--primary-soft)', color: 'var(--primary-deep)', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={40} stroke={2.4}/>
        </div>
        <div className="section-eyebrow">¡Publicación creada!</div>
        <h1 className="display" style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, margin: '12px 0 16px', lineHeight: 1.05 }}>
          Tu publicación está <span style={{ color: 'var(--primary)' }}>online</span>.
        </h1>
        <p style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 480, margin: '0 auto 32px' }}>
          Los compradores ya pueden ver "<strong style={{ color: 'var(--ink)' }}>{form.titulo}</strong>" y contactarte directo.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
            Ver en el listado
          </button>
          <button className="btn btn-ghost btn-lg" onClick={() => { setSuccess(null); setForm({ titulo: '', cat: '', descripcion: '', precio: '', aConsultar: false, ciudad: '', contacto: { whatsapp: '', email: '', telefono: '' }, fotos: [], condicion: '' }); }}>
            Publicar otra
          </button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="container">
        <div style={{ padding: '32px 0 0' }}>
          <div className="section-eyebrow">Publicación gratuita · Sin comisiones</div>
          <h1 className="display" style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, margin: '8px 0 8px', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            Contanos qué vendés.
          </h1>
          <p style={{ fontSize: 16, color: 'var(--muted)', maxWidth: 580, margin: 0 }}>
            Mientras más completo el aviso, más rápido te contactan. Tardás menos de dos minutos.
          </p>
          <button className="btn btn-ghost btn-sm" type="button" onClick={fillDemo} style={{ marginTop: 16 }}>
            <Icon name="badge" size={14}/> Cargar datos de demo
          </button>
        </div>

        <div className="publicar">
          <form className="publicar-form" onSubmit={onSubmit} noValidate>
            {/* Step 1 — Fotos */}
            <div className="form-step">
              <div className="form-step-head">
                <div className="form-step-num">1</div>
                <div>
                  <h2 className="form-step-title">Fotos del producto</h2>
                  <div className="form-step-subtitle">Hasta 5 fotos. La primera será la portada.</div>
                </div>
              </div>

              <div
                data-field="fotos"
                className={`upload-zone ${dragOver ? 'is-drag' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  onFiles(e.dataTransfer.files);
                }}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="upload-zone-icon"><Icon name="upload" size={22}/></div>
                <strong>Arrastrá tus fotos acá</strong>
                <small>o hacé clic para elegir desde tu dispositivo</small>
                <small style={{ marginTop: 6 }}>JPG, PNG · máx. 5 fotos</small>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={(e) => { onFiles(e.target.files); e.target.value = ''; }}
                />
              </div>
              {errors.fotos && <div className="field-error" style={{ marginTop: 8 }}>{errors.fotos}</div>}

              {form.fotos.length > 0 && (
                <div className="photo-grid">
                  {form.fotos.map((p, i) => (
                    <div key={i} className={`photo-slot ${i === 0 ? 'is-cover' : ''}`} style={{ borderStyle: 'solid', borderColor: 'var(--border)' }}>
                      <img src={p.url} alt={p.name}/>
                      <button type="button" className="photo-remove" onClick={() => removePhoto(i)} aria-label="Quitar">
                        <Icon name="close" size={12} stroke={2.4}/>
                      </button>
                    </div>
                  ))}
                  {Array.from({ length: Math.max(0, 5 - form.fotos.length) }).map((_, i) => (
                    <div key={`empty-${i}`} className="photo-slot" onClick={() => fileInputRef.current?.click()} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-2)' }}>
                      <Icon name="plus" size={20}/>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2 — Info básica */}
            <div className="form-step">
              <div className="form-step-head">
                <div className="form-step-num">2</div>
                <div>
                  <h2 className="form-step-title">Datos del producto</h2>
                  <div className="form-step-subtitle">Título, categoría y descripción.</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="field" data-field="titulo">
                  <label className="field-label">Título del producto</label>
                  <input
                    className={`input ${errors.titulo ? 'has-error' : ''}`}
                    value={form.titulo}
                    onChange={e => setField('titulo', e.target.value)}
                    placeholder="Ej: iPhone 13 128GB negro impecable"
                    maxLength={80}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="field-error">{errors.titulo}</span>
                    <span className="field-hint mono">{form.titulo.length}/80</span>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field" data-field="cat">
                    <label className="field-label">Categoría</label>
                    <select
                      className={`select ${errors.cat ? 'has-error' : ''}`}
                      value={form.cat}
                      onChange={e => setField('cat', e.target.value)}
                    >
                      <option value="">Elegí una…</option>
                      {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                    </select>
                    {errors.cat && <span className="field-error">{errors.cat}</span>}
                  </div>
                  <div className="field" data-field="condicion">
                    <label className="field-label">Condición</label>
                    <div className="checkbox-pill-group">
                      {[
                        { id: 'nuevo', label: 'Nuevo' },
                        { id: 'usado-bueno', label: 'Usado · bueno' },
                        { id: 'usado-regular', label: 'Usado · regular' },
                      ].map(c => (
                        <label key={c.id} className={`checkbox-pill ${form.condicion === c.id ? 'is-on' : ''}`}>
                          <input
                            type="radio"
                            name="condicion"
                            checked={form.condicion === c.id}
                            onChange={() => setField('condicion', c.id)}
                            hidden
                          />
                          {c.label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="field" data-field="descripcion">
                  <label className="field-label">Descripción</label>
                  <textarea
                    className={`textarea ${errors.descripcion ? 'has-error' : ''}`}
                    rows={5}
                    value={form.descripcion}
                    onChange={e => setField('descripcion', e.target.value)}
                    placeholder="Detallá estado, modelo, motivo de venta, accesorios incluidos, etc."
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span className="field-error">{errors.descripcion}</span>
                    <span className="field-hint mono">{form.descripcion.length} caracteres</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 — Precio y ubicación */}
            <div className="form-step">
              <div className="form-step-head">
                <div className="form-step-num">3</div>
                <div>
                  <h2 className="form-step-title">Precio y ubicación</h2>
                  <div className="form-step-subtitle">¿Cuánto pedís? ¿Desde dónde vendés?</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="field" data-field="precio">
                  <label className="field-label">Precio</label>
                  <div className="price-row">
                    <div style={{ position: 'relative', flex: 1 }}>
                      <span className="mono" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)', fontSize: 15, fontWeight: 600 }}>$</span>
                      <input
                        className={`input ${errors.precio ? 'has-error' : ''}`}
                        value={form.precio}
                        onChange={e => setField('precio', e.target.value.replace(/[^\d]/g, ''))}
                        placeholder="0"
                        disabled={form.aConsultar}
                        style={{ paddingLeft: 32, opacity: form.aConsultar ? 0.4 : 1 }}
                        inputMode="numeric"
                      />
                    </div>
                    <label className={`price-toggle ${form.aConsultar ? 'is-on' : ''}`}>
                      <input
                        type="checkbox"
                        checked={form.aConsultar}
                        onChange={e => { setField('aConsultar', e.target.checked); if (e.target.checked) setField('precio', ''); }}
                      />
                      <Icon name={form.aConsultar ? 'check' : 'plus'} size={14}/>
                      A consultar
                    </label>
                  </div>
                  {form.precio && !form.aConsultar && (
                    <div className="field-hint mono">{formatPrecio(Number(form.precio))}</div>
                  )}
                  {errors.precio && <span className="field-error">{errors.precio}</span>}
                </div>

                <div className="field" data-field="ciudad">
                  <label className="field-label">Ubicación</label>
                  <div style={{ position: 'relative' }}>
                    <Icon name="mapPin" size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}/>
                    <input
                      className={`input ${errors.ciudad ? 'has-error' : ''}`}
                      value={form.ciudad}
                      onChange={e => setField('ciudad', e.target.value)}
                      placeholder="Ej: Palermo, CABA"
                      style={{ paddingLeft: 38 }}
                    />
                  </div>
                  {errors.ciudad && <span className="field-error">{errors.ciudad}</span>}
                </div>
              </div>
            </div>

            {/* Step 4 — Contacto */}
            <div className="form-step">
              <div className="form-step-head">
                <div className="form-step-num">4</div>
                <div>
                  <h2 className="form-step-title">¿Cómo te contactan?</h2>
                  <div className="form-step-subtitle">Completá al menos uno. Mostramos solo lo que cargues.</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }} data-field="contacto">
                <div className="field" data-field="whatsapp">
                  <label className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon name="whatsapp" size={14}/> WhatsApp <span className="muted" style={{ fontWeight: 400 }}>(recomendado)</span>
                  </label>
                  <input
                    className={`input ${errors.whatsapp ? 'has-error' : ''}`}
                    value={form.contacto.whatsapp}
                    onChange={e => setContacto('whatsapp', e.target.value)}
                    placeholder="+54 9 11 1234-5678"
                  />
                  {errors.whatsapp && <span className="field-error">{errors.whatsapp}</span>}
                </div>
                <div className="field" data-field="email">
                  <label className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon name="mail" size={14}/> Email
                  </label>
                  <input
                    className={`input ${errors.email ? 'has-error' : ''}`}
                    value={form.contacto.email}
                    onChange={e => setContacto('email', e.target.value)}
                    placeholder="tu@email.com"
                    type="email"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
                <div className="field" data-field="telefono">
                  <label className="field-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon name="phone" size={14}/> Teléfono fijo (opcional)
                  </label>
                  <input
                    className="input"
                    value={form.contacto.telefono}
                    onChange={e => setContacto('telefono', e.target.value)}
                    placeholder="011 4567-8901"
                  />
                </div>
                {errors.contacto && <span className="field-error">{errors.contacto}</span>}
              </div>
            </div>

            {/* Submit */}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div className="muted" style={{ fontSize: 13, maxWidth: 360 }}>
                Al publicar aceptás las <a style={{ textDecoration: 'underline' }}>reglas de Véndeme</a>. Tu publicación queda activa 30 días.
              </div>
              <button
                className="btn btn-primary btn-xl"
                type="submit"
                disabled={submitting}
                style={{ minWidth: 220 }}
              >
                {submitting ? (
                  <><svg className="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="9" opacity="0.3"/><path d="M21 12a9 9 0 0 0-9-9"/></svg> Publicando…</>
                ) : (
                  <><Icon name="check" size={16} stroke={2.4}/> Publicar gratis</>
                )}
              </button>
            </div>
          </form>

          {/* Preview pane */}
          <aside className="preview-pane">
            <div className="preview-eyebrow">Vista previa</div>
            <div className="preview-card" style={{ marginTop: 8 }}>
              {form.fotos[0] ? (
                <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: '#000' }}>
                  <img src={form.fotos[0].url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
                </div>
              ) : form.cat ? (
                <ProductImage product={{ id: 'preview', titulo: form.titulo || 'Tu producto', cat: form.cat }} aspect="4/3"/>
              ) : (
                <div style={{ aspectRatio: '4/3', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 13, fontWeight: 500 }}>
                  Subí una foto
                </div>
              )}
              <div style={{ padding: 18 }}>
                {form.cat && (
                  <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, marginBottom: 8, letterSpacing: '-0.005em' }}>
                    {categoryById(form.cat).label}
                  </div>
                )}
                <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--ink)', minHeight: 22, marginBottom: 8 }}>
                  {form.titulo || <span className="muted">Tu título aparecerá acá</span>}
                </div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.01em', marginBottom: 10 }}>
                  {form.aConsultar ? 'A consultar' : (form.precio ? formatPrecio(Number(form.precio)) : <span className="muted" style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 400 }}>Definí un precio</span>)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="mapPin" size={12}/>
                  {form.ciudad || 'Tu ubicación'}
                </div>
              </div>
            </div>
            <div style={{ marginTop: 14, padding: 16, background: 'var(--surface-2)', borderRadius: 12, fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.5 }}>
              <strong style={{ color: 'var(--ink)', display: 'block', marginBottom: 6 }}>💡 Tips para vender más rápido</strong>
              Fotos con buena luz, título descriptivo, precio realista y responder rápido los mensajes.
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { PublicarPage });

// Mock data para Véndeme — marketplace LATAM (es-AR)

const CATEGORIES = [
  { id: "ropa",      label: "Ropa",         hue: 18,  hue2: 35  },
  { id: "electro",   label: "Electrónica",  hue: 210, hue2: 250 },
  { id: "hogar",     label: "Hogar",        hue: 145, hue2: 95  },
  { id: "vehiculos", label: "Vehículos",    hue: 0,   hue2: 340 },
  { id: "servicios", label: "Servicios",    hue: 275, hue2: 310 },
  { id: "otros",     label: "Otros",        hue: 45,  hue2: 25  },
];

// Vendedores
const SELLERS = [
  { id: "u1", nombre: "Lucía Fernández",  ciudad: "Palermo, CABA",      desde: "2023",  rating: 4.9, ventas: 47, bio: "Vendo cosas que ya no uso. Trato directo, sin complicaciones." },
  { id: "u2", nombre: "Martín Rodríguez", ciudad: "La Plata, BA",       desde: "2024",  rating: 4.7, ventas: 23, bio: "Coleccionista. Todo lo que vendo está chequeado." },
  { id: "u3", nombre: "Camila Acosta",    ciudad: "Caballito, CABA",    desde: "2022",  rating: 5.0, ventas: 112, bio: "Mamá de dos, vendo cosas de los chicos en muy buen estado." },
  { id: "u4", nombre: "Diego Sosa",       ciudad: "Lanús, BA",          desde: "2024",  rating: 4.6, ventas: 8,  bio: "Particular vende. Consultas por WhatsApp." },
  { id: "u5", nombre: "Sofía Méndez",     ciudad: "Villa Crespo, CABA", desde: "2023",  rating: 4.8, ventas: 64, bio: "Diseñadora. Vendo piezas únicas hechas a mano." },
  { id: "u6", nombre: "Tomás Iglesias",   ciudad: "Quilmes, BA",        desde: "2021",  rating: 4.9, ventas: 201, bio: "Compraventa de electrónica. Garantía 30 días." },
  { id: "u7", nombre: "Valentina Ruiz",   ciudad: "Recoleta, CABA",     desde: "2025",  rating: 5.0, ventas: 3,  bio: "Mudanza, vendo todo." },
  { id: "u8", nombre: "Joaquín Pérez",    ciudad: "Belgrano, CABA",     desde: "2022",  rating: 4.5, ventas: 31, bio: "Mecánico, vendo repuestos y autos." },
];

// Productos — 36 items para sensación de marketplace lleno
const PRODUCTS = [
  // Ropa
  { id: "p01", titulo: "Campera de jean oversize",          precio: 24500,  cat: "ropa",      seller: "u1", ciudad: "Palermo, CABA",   fecha: "Hace 2 horas", descripcion: "Campera de jean talle M, color celeste claro. Usada pocas veces, impecable. Corte oversize, ideal para entretiempo. Sin manchas ni roturas.", condicion: "Usado · Como nuevo" },
  { id: "p02", titulo: "Zapatillas running talle 42",       precio: 38900,  cat: "ropa",      seller: "u4", ciudad: "Lanús, BA",       fecha: "Hace 5 horas", descripcion: "Zapatillas de running prácticamente sin uso, talle 42. Color negro con detalles naranjas. Vienen con caja original.", condicion: "Usado · Como nuevo" },
  { id: "p03", titulo: "Vestido fiesta largo negro",        precio: 18000,  cat: "ropa",      seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Ayer",       descripcion: "Vestido largo negro, talle S, una sola postura. Tela tipo crepé con detalles bordados. Ideal para eventos.", condicion: "Usado · Buen estado" },
  { id: "p04", titulo: "Buzo hoodie unisex bordado",        precio: 14500,  cat: "ropa",      seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Hace 3 días", descripcion: "Buzo hoodie con bordado hecho a mano. Talle único, 100% algodón. Diseño exclusivo.", condicion: "Nuevo" },
  { id: "p05", titulo: "Cartera de cuero marrón",           precio: 32000,  cat: "ropa",      seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 1 semana", descripcion: "Cartera de cuero genuino, color marrón whisky. Compartimentos internos y bolsillo con cierre.", condicion: "Usado · Buen estado" },
  { id: "p06", titulo: "Remera vintage Rolling Stones",     precio: 9500,   cat: "ropa",      seller: "u2", ciudad: "La Plata, BA",    fecha: "Hace 2 días", descripcion: "Remera original tour 2016, talle L. Algodón pesado, sin agujeros.", condicion: "Usado · Buen estado" },

  // Electrónica
  { id: "p07", titulo: "iPhone 13 128GB",                   precio: 580000, cat: "electro",   seller: "u6", ciudad: "Quilmes, BA",     fecha: "Hace 1 hora", descripcion: "iPhone 13 color medianoche, 128GB, batería al 89%. Libre de fábrica, sin detalles estéticos. Incluye cable y caja original.", condicion: "Usado · Como nuevo" },
  { id: "p08", titulo: "Notebook Lenovo IdeaPad i5",        precio: 720000, cat: "electro",   seller: "u6", ciudad: "Quilmes, BA",     fecha: "Hace 4 horas", descripcion: "Notebook Lenovo IdeaPad, Intel Core i5 11va gen, 16GB RAM, 512GB SSD. Pantalla 15.6\". Excelente para trabajo y estudio.", condicion: "Usado · Buen estado" },
  { id: "p09", titulo: "Auriculares Sony WH-1000XM4",       precio: 195000, cat: "electro",   seller: "u1", ciudad: "Palermo, CABA",   fecha: "Ayer",       descripcion: "Auriculares Sony con cancelación de ruido, color negro. Caja, cable y estuche incluidos. Funcionan perfecto.", condicion: "Usado · Buen estado" },
  { id: "p10", titulo: "Smart TV Samsung 55\" 4K",          precio: 450000, cat: "electro",   seller: "u7", ciudad: "Recoleta, CABA",  fecha: "Hace 3 días", descripcion: "Smart TV Samsung 55 pulgadas, 4K UHD. Funciona impecable, mudanza me obliga a venderlo. Control remoto incluido.", condicion: "Usado · Como nuevo" },
  { id: "p11", titulo: "Cámara Canon EOS Rebel T7",         precio: 380000, cat: "electro",   seller: "u2", ciudad: "La Plata, BA",    fecha: "Hace 1 semana", descripcion: "Cámara reflex Canon EOS Rebel T7 con lente 18-55mm. Poco uso, cuidada al máximo. Bolso y memoria 32GB incluidos.", condicion: "Usado · Buen estado" },
  { id: "p12", titulo: "PlayStation 5 + 2 joysticks",       precio: 850000, cat: "electro",   seller: "u4", ciudad: "Lanús, BA",       fecha: "Hace 6 horas", descripcion: "PS5 versión disco, con dos joysticks Dualsense y FIFA 24. Caja original, recibo de compra.", condicion: "Usado · Como nuevo" },
  { id: "p13", titulo: "iPad Air 4ta gen 64GB",             precio: 480000, cat: "electro",   seller: "u1", ciudad: "Palermo, CABA",   fecha: "Hace 2 días", descripcion: "iPad Air 64GB color azul cielo. Incluye Apple Pencil 2da gen y funda. Sin detalles.", condicion: "Usado · Buen estado" },

  // Hogar
  { id: "p14", titulo: "Sillón de 3 cuerpos beige",         precio: 280000, cat: "hogar",     seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 5 horas", descripcion: "Sillón de tres cuerpos color beige, tela suave. 2.10m de largo. Mudanza, retiro por mi cuenta.", condicion: "Usado · Buen estado" },
  { id: "p15", titulo: "Heladera Whirlpool no-frost",       precio: 520000, cat: "hogar",     seller: "u7", ciudad: "Recoleta, CABA",  fecha: "Ayer",       descripcion: "Heladera Whirlpool no-frost, 375 litros. Funciona perfecta, 3 años de uso. Color silver.", condicion: "Usado · Buen estado" },
  { id: "p16", titulo: "Mesa de comedor madera maciza",     precio: 165000, cat: "hogar",     seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 4 días", descripcion: "Mesa de comedor de madera maciza, 1.60 x 0.90m. Para 6 personas. Pequeñas marcas de uso.", condicion: "Usado · Buen estado" },
  { id: "p17", titulo: "Cafetera Nespresso Citiz",          precio: 85000,  cat: "hogar",     seller: "u1", ciudad: "Palermo, CABA",   fecha: "Hace 3 días", descripcion: "Cafetera Nespresso Citiz roja, funciona perfecto. Descalcificada recientemente. Aeroccino incluido.", condicion: "Usado · Como nuevo" },
  { id: "p18", titulo: "Set de ollas T-fal x 5 piezas",     precio: 42000,  cat: "hogar",     seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 1 semana", descripcion: "Set de 5 ollas y sartenes T-fal antiadherentes. Usadas, en buen estado general.", condicion: "Usado · Buen estado" },
  { id: "p19", titulo: "Lámpara de pie nórdica trípode",    precio: 28000,  cat: "hogar",     seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Hace 2 días", descripcion: "Lámpara de pie estilo nórdico, trípode de madera y pantalla de tela. 1.55m de alto. Como nueva.", condicion: "Usado · Como nuevo" },
  { id: "p20", titulo: "Cuadro abstracto pintado a mano",   precio: 35000,  cat: "hogar",     seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Hace 4 días", descripcion: "Cuadro abstracto pintado a mano sobre bastidor 80x100cm. Tonos cálidos. Pieza única firmada.", condicion: "Nuevo" },

  // Vehículos
  { id: "p21", titulo: "Bicicleta MTB Trek Marlin 5",       precio: 320000, cat: "vehiculos", seller: "u4", ciudad: "Lanús, BA",       fecha: "Ayer",       descripcion: "Mountain bike Trek Marlin 5, rodado 29, talle M. 2 años de uso, mantenimiento al día. Cambios Shimano.", condicion: "Usado · Buen estado" },
  { id: "p22", titulo: "Renault Sandero 2018 GPS",          precio: 8900000,cat: "vehiculos", seller: "u8", ciudad: "Belgrano, CABA",  fecha: "Hace 6 horas", descripcion: "Renault Sandero 1.6 16V GPS, 2018, 78.000km. Único dueño, papeles al día. Service oficial. Aire, dirección, GPS.", condicion: "Usado · Buen estado" },
  { id: "p23", titulo: "Moto Honda Wave 110 2022",          precio: 1450000,cat: "vehiculos", seller: "u8", ciudad: "Belgrano, CABA",  fecha: "Hace 2 días", descripcion: "Honda Wave 110, modelo 2022, 12.000km. Impecable, una sola dueña. Papeles al día.", condicion: "Usado · Como nuevo" },
  { id: "p24", titulo: "Casco moto LS2 talle L",            precio: 38000,  cat: "vehiculos", seller: "u4", ciudad: "Lanús, BA",       fecha: "Hace 3 días", descripcion: "Casco LS2 integral, talle L, color negro mate. Usado 2 veces, como nuevo.", condicion: "Usado · Como nuevo" },
  { id: "p25", titulo: "Cubiertas 195/65 R15 (par)",        precio: 95000,  cat: "vehiculos", seller: "u8", ciudad: "Belgrano, CABA",  fecha: "Hace 5 días", descripcion: "Par de cubiertas Pirelli 195/65 R15 con 80% de banda. Sin pinchaduras ni parches.", condicion: "Usado · Buen estado" },

  // Servicios
  { id: "p26", titulo: "Clases particulares de inglés",     precio: null,   cat: "servicios", seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Hace 1 día", descripcion: "Profesora particular de inglés, todos los niveles. Clases online o presenciales. Horarios flexibles. Consultá precio según nivel.", condicion: "A consultar" },
  { id: "p27", titulo: "Diseño de logos y branding",        precio: 45000,  cat: "servicios", seller: "u5", ciudad: "Villa Crespo, CABA", fecha: "Hace 2 días", descripcion: "Diseñadora gráfica, hago logos y identidad visual para emprendimientos. Incluye 3 propuestas y revisiones ilimitadas.", condicion: "Servicio" },
  { id: "p28", titulo: "Mudanzas y fletes CABA y GBA",      precio: null,   cat: "servicios", seller: "u8", ciudad: "Belgrano, CABA",  fecha: "Hace 4 horas", descripcion: "Servicio de mudanzas y fletes. Camioneta propia, manta y embalaje incluido. Presupuesto sin cargo. Consultá disponibilidad.", condicion: "A consultar" },
  { id: "p29", titulo: "Reparación de PCs y notebooks",     precio: 15000,  cat: "servicios", seller: "u6", ciudad: "Quilmes, BA",     fecha: "Hace 1 semana", descripcion: "Técnico con 10 años de experiencia. Reparación, formateo, instalación. Voy a domicilio en zona sur. Diagnóstico gratis.", condicion: "Servicio" },
  { id: "p30", titulo: "Fotografía para eventos",           precio: 120000, cat: "servicios", seller: "u2", ciudad: "La Plata, BA",    fecha: "Hace 3 días", descripcion: "Fotógrafo para cumpleaños, casamientos y eventos sociales. 4 horas de cobertura, fotos editadas en alta resolución.", condicion: "Servicio" },

  // Otros
  { id: "p31", titulo: "Bajo eléctrico Yamaha 4 cuerdas",   precio: 220000, cat: "otros",     seller: "u2", ciudad: "La Plata, BA",    fecha: "Hace 2 días", descripcion: "Bajo eléctrico Yamaha TRBX 174, 4 cuerdas, color negro. Sonido potente, ideal para principiantes intermedios.", condicion: "Usado · Buen estado" },
  { id: "p32", titulo: "Libros de psicología (lote x 12)",  precio: 28000,  cat: "otros",     seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 5 días", descripcion: "Lote de 12 libros de psicología, autores varios. Todos en muy buen estado, algunos con subrayados a lápiz.", condicion: "Usado · Buen estado" },
  { id: "p33", titulo: "Cuna funcional + colchón",          precio: 65000,  cat: "otros",     seller: "u3", ciudad: "Caballito, CABA", fecha: "Hace 4 días", descripcion: "Cuna funcional de madera, se convierte en cama de 1 plaza. Incluye colchón sin usar.", condicion: "Usado · Como nuevo" },
  { id: "p34", titulo: "Plantas y macetas variadas",        precio: 4500,   cat: "otros",     seller: "u7", ciudad: "Recoleta, CABA",  fecha: "Hace 1 día", descripcion: "Vendo plantas y macetas variadas — monsteras, sansevierias, suculentas. Precio por unidad, vienen surtidos.", condicion: "Nuevo" },
  { id: "p35", titulo: "Cafetera express De'Longhi",        precio: 145000, cat: "otros",     seller: "u1", ciudad: "Palermo, CABA",   fecha: "Hace 3 días", descripcion: "Cafetera express De'Longhi Dedica con vaporizador. Estado impecable, casi sin uso.", condicion: "Usado · Como nuevo" },
  { id: "p36", titulo: "Skateboard completo Element",       precio: 55000,  cat: "otros",     seller: "u4", ciudad: "Lanús, BA",       fecha: "Hace 1 semana", descripcion: "Skate Element completo, ruedas Spitfire, trucks Independent. Usado pero en muy buen estado.", condicion: "Usado · Buen estado" },
];

function formatPrecio(n) {
  if (n == null) return "A consultar";
  return "$ " + n.toLocaleString("es-AR");
}

function sellerById(id) { return SELLERS.find(s => s.id === id); }
function productById(id) { return PRODUCTS.find(p => p.id === id); }
function categoryById(id) { return CATEGORIES.find(c => c.id === id); }
function productsBySeller(id) { return PRODUCTS.filter(p => p.seller === id); }

Object.assign(window, {
  CATEGORIES, SELLERS, PRODUCTS,
  formatPrecio, sellerById, productById, categoryById, productsBySeller,
});

/* =========================================
   1. MENÚ HAMBURGUESA
   ========================================= */
const btnMenu = document.getElementById('btn-menu');
const navLinks = document.getElementById('nav-links');
const enlaces = navLinks.querySelectorAll('a');

function cerrarMenu() {
  navLinks.classList.remove('activo');
  btnMenu.classList.remove('activo');
  btnMenu.setAttribute('aria-expanded', 'false');
}

btnMenu.addEventListener('click', () => {
  const estaAbierto = navLinks.classList.toggle('activo');
  btnMenu.classList.toggle('activo', estaAbierto);
  btnMenu.setAttribute('aria-expanded', estaAbierto);
});

enlaces.forEach((enlace) => enlace.addEventListener('click', cerrarMenu));

document.addEventListener('click', (e) => {
  if (!navLinks.contains(e.target) && !btnMenu.contains(e.target) && navLinks.classList.contains('activo')) {
    cerrarMenu();
  }
});

/* =========================================
   1B. IDIOMA, TEMA Y TRADUCCIONES
   ========================================= */
const traducciones = {
  es: {
    sinFiltros: 'Mostrando todo el catálogo',
    filtrosActivos: 'Filtros activos:',
    limpiar: 'Limpiar',
    navInicio: 'Inicio',
    navCatalogo: 'Catálogo',
    navNosotros: 'Nosotros',
    tituloCatalogo: 'Foto imanes, muebles Montessori e invitaciones en Costa Rica',
    tituloFotoImanes: 'Foto imanes personalizados en Costa Rica',
    tituloMontessori: 'Muebles Montessori en Costa Rica',
    tituloInvitaciones: 'Invitaciones web personalizadas en Costa Rica',
    descripcionFotoImanes: 'Convierte tus fotos en imanes personalizados para recuerdos familiares, regalos y eventos. Consulta opciones de diseño y envío por WhatsApp.',
    descripcionMontessori: 'Explora muebles Montessori de madera para acompañar el aprendizaje y la autonomía: torre de aprendizaje, triángulo Pikler y set de mesa con silla cubo, fabricados artesanalmente en Costa Rica.',
    descripcionInvitaciones: 'Celebra con invitaciones web personalizadas para bodas, 15 años, baby showers y cumpleaños. Incluyen diseño a medida y opciones para compartir ubicación y recibir confirmaciones por WhatsApp.',
    buscarPlaceholder: 'Buscar producto...',
    todasCategorias: 'Todas las categorías',
    agregarCarrito: 'Agregar al carrito',
    volverCatalogo: '← Volver al catálogo',
    tuCarrito: 'Tu Carrito',
    pedirWhatsapp: 'Pedir por WhatsApp',
    vaciarCarrito: 'Vaciar carrito',
    carritoVacio: 'Tu carrito está vacío.',
    sinResultados: 'No se encontraron productos con ese criterio.',
    cargando: 'Cargando productos...',
    errorCarga: 'No se pudieron cargar los productos. Asegúrate de abrir el proyecto con un servidor local.',
    descDefault: 'Producto disponible en SKA Solution. Contáctanos para más detalles o personalización.',
    notaLabel: 'Personalización o detalles del pedido (opcional):',
    notaPlaceholder: 'Escribe aquí detalles como tamaño, diseño o mensaje...',
    alertaVacio: 'Agrega productos antes de pedir.',
    derechos: '© 2026 SKA Solution - Todos los derechos reservados',
    saludoWhatsapp: 'Hola SKA Solution, me gustaría hacer el siguiente pedido:',
    notaEtiqueta: 'Nota',
    categorias: {
      fotoImanes: 'Foto Imanes',
      'estimulacion-temprana': 'Estimulación Temprana',
      'invitaciones': 'Invitaciones'
    }
  },
  en: {
    sinFiltros: 'Showing full catalog',
    filtrosActivos: 'Active filters:',
    limpiar: 'Clear',
    navInicio: 'Home',
    navCatalogo: 'Catalog',
    navNosotros: 'About Us',
    tituloCatalogo: 'Photo magnets, Montessori furniture and invitations in Costa Rica',
    tituloFotoImanes: 'Custom photo magnets in Costa Rica',
    tituloMontessori: 'Montessori furniture in Costa Rica',
    tituloInvitaciones: 'Custom digital invitations in Costa Rica',
    descripcionFotoImanes: 'Turn your photos into custom magnets for family keepsakes, gifts, and events. Ask us about design and shipping options via WhatsApp.',
    descripcionMontessori: 'Explore handcrafted wooden Montessori furniture for learning and independence, including a learning tower, Pikler triangle, and table-and-chair set.',
    descripcionInvitaciones: 'Celebrate with custom wedding, quinceañera, baby shower, and birthday invitation websites, with custom designs, maps, and WhatsApp RSVP options.',
    buscarPlaceholder: 'Search product...',
    todasCategorias: 'All categories',
    agregarCarrito: 'Add to cart',
    volverCatalogo: '← Back to catalog',
    tuCarrito: 'Your Cart',
    pedirWhatsapp: 'Order via WhatsApp',
    vaciarCarrito: 'Empty cart',
    carritoVacio: 'Your cart is empty.',
    sinResultados: 'No products found matching your search.',
    cargando: 'Loading products...',
    errorCarga: 'Could not load products. Make sure to open the project with a local server.',
    descDefault: 'Product available at SKA Solution. Contact us for more details or customization.',
    notaLabel: 'Customization or order details (optional):',
    notaPlaceholder: 'Write details such as size, design, or message...',
    alertaVacio: 'Add products before ordering.',
    derechos: '© 2026 SKA Solution - All rights reserved',
    saludoWhatsapp: 'Hello SKA Solution, I would like to place the following order:',
    notaEtiqueta: 'Note',
    categorias: {
      fotoImanes: 'Photo Magnets',
      'estimulacion-temprana': 'Early Stimulation',
      'invitaciones' : 'invitations'
    }
  }
};

let idiomaActual = localStorage.getItem('ska_idioma') || 'es';
let productoDetalleActualId = null;

const btnIdioma = document.getElementById('btn-idioma');
const labelIdioma = document.getElementById('label-idioma');
const btnTema = document.getElementById('btn-tema');

function obtenerTextoProducto(prod, campo) {
  if (idiomaActual === 'en' && prod[`${campo}_en`]) {
    return prod[`${campo}_en`];
  }
  return prod[campo] || '';
}

function traducirCategoria(cat) {
  return traducciones[idiomaActual].categorias[cat] || (cat.charAt(0).toUpperCase() + cat.slice(1));
}

function aplicarTema(oscuro) {
  document.body.classList.toggle('tema-oscuro', oscuro);
  btnTema.textContent = oscuro ? '☀️' : '🌙';
  localStorage.setItem('ska_tema', oscuro ? 'oscuro' : 'claro');
}

btnTema.addEventListener('click', () => {
  aplicarTema(!document.body.classList.contains('tema-oscuro'));
});

/* =========================================
   2. CONFIGURACIÓN Y CARGA DE ARCHIVOS JSON
   ========================================= */
const archivosCategorias = ['fotoImanes', 'estimulacion-temprana', 'invitaciones'];
const paginasCategoria = {
  fotoImanes: 'foto-imanes.html',
  'estimulacion-temprana': 'muebles-montessori.html',
  invitaciones: 'invitaciones.html'
};
const categoriaPaginaActual = document.body.dataset.categoriaPagina || '';
let productos = [];

const gridProductos = document.getElementById('grid-productos');
const buscador = document.getElementById('buscador');
const filtroCategoria = document.getElementById('filtro-categoria');

const formatoMoneda = (valor) => `₡${valor.toLocaleString('es-CR')}`;

async function cargarCatalogoDesdeJSON() {
  if (gridProductos.children.length === 0) {
    gridProductos.innerHTML = `<p>${traducciones[idiomaActual].cargando}</p>`;
  }

  try {
    const categoriasACargar = categoriaPaginaActual ? [categoriaPaginaActual] : archivosCategorias;
    const promesas = categoriasACargar.map(async (categoria) => {
      const respuesta = await fetch(`data/${categoria}.json`);
      if (!respuesta.ok) throw new Error(`No se pudo cargar data/${categoria}.json`);

      const items = await respuesta.json();

      return items.map((prod) => ({
        ...prod,
        categoria: categoria
      }));
    });

    const resultados = await Promise.all(promesas);
    productos = resultados.flat();

    llenarSelectCategorias();
    if (categoriaPaginaActual) {
      filtroCategoria.value = categoriaPaginaActual;
    }
    filtrarCatalogo();

    if (window.location.hash.startsWith('#producto-')) {
      const idInicial = Number(window.location.hash.replace('#producto-', ''));
      if (idInicial) abrirDetalleProducto(idInicial, false);
    }
  } catch (error) {
    console.error('Error al cargar el catálogo:', error);
    gridProductos.innerHTML = `<p>${traducciones[idiomaActual].errorCarga}</p>`;
  }
}

function llenarSelectCategorias() {
  archivosCategorias.forEach((cat) => {
    const opcion = document.createElement('option');
    opcion.value = cat;
    opcion.textContent = traducirCategoria(cat);
    filtroCategoria.appendChild(opcion);
  });
}

/* =========================================
   3. RENDERIZADO, FILTROS Y VISTA DETALLE
   ========================================= */
const catalogoHeader = document.querySelector('.catalogo-header');
const vistaDetalle = document.getElementById('vista-detalle');
const contenedorDetalle = document.getElementById('detalle-producto');
const btnVolver = document.getElementById('btn-volver');

const estadoFiltros = document.getElementById('estado-filtros');
const textoFiltros = document.getElementById('texto-filtros');
const btnLimpiarFiltros = document.getElementById('btn-limpiar-filtros');

function crearPlaceholderHTML(nombre) {
  return `
    <div class="img-placeholder">
      <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
      <span>${nombre}</span>
    </div>
  `;
}

function renderizarProductos(lista) {
  gridProductos.innerHTML = '';
  const t = traducciones[idiomaActual];

  if (lista.length === 0) {
    gridProductos.innerHTML = `<p>${t.sinResultados}</p>`;
    return;
  }

  lista.forEach((prod) => {
    const card = document.createElement('article');
    card.className = 'card-producto';
    const nombreVisible = obtenerTextoProducto(prod, 'nombre');

    const mediaHTML = prod.imagen
      ? `<img src="${prod.imagen}" alt="${nombreVisible}" loading="lazy" onerror="this.parentElement.innerHTML = crearPlaceholderHTML('${nombreVisible.replace(/'/g, "\\'")}')" />`
      : crearPlaceholderHTML(nombreVisible);

    card.innerHTML = `
      <div class="card-media ver-detalle" data-id="${prod.id}">
        ${mediaHTML}
      </div>
      <div class="card-info">
        <span class="card-categoria">${traducirCategoria(prod.categoria)}</span>
        <h3 class="link-titulo ver-detalle" data-id="${prod.id}">${nombreVisible}</h3>
        <p class="card-precio">${formatoMoneda(prod.precio)}</p>
        <button class="btn-agregar" data-id="${prod.id}">${t.agregarCarrito}</button>
      </div>
    `;
    gridProductos.appendChild(card);
  });
}

function abrirDetalleProducto(id, guardarHistorial = true) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  productoDetalleActualId = id;
  const t = traducciones[idiomaActual];
  const nombreVisible = obtenerTextoProducto(producto, 'nombre');
  const descripcionVisible = obtenerTextoProducto(producto, 'descripcion') || t.descDefault;
  const placeholderNotaVisible = obtenerTextoProducto(producto, 'placeholderNota') || t.notaPlaceholder;

  if (guardarHistorial) {
    history.pushState({ vista: 'detalle', id }, '', `#producto-${id}`);
  }

  const listaFotos = (producto.imagenes && producto.imagenes.length > 0)
    ? producto.imagenes
    : (producto.imagen ? [producto.imagen] : []);

  const imagenPrincipalHTML = listaFotos.length > 0
    ? `<img id="imagen-principal" src="${listaFotos[0]}" alt="${nombreVisible}" onerror="this.parentElement.innerHTML = crearPlaceholderHTML('${nombreVisible.replace(/'/g, "\\'")}')" />`
    : crearPlaceholderHTML(nombreVisible);

  const miniaturasHTML = listaFotos.length > 1
    ? `<div class="galeria-miniaturas">
        ${listaFotos.map((url, idx) => `
          <img src="${url}" alt="Vista ${idx + 1}" class="miniatura ${idx === 0 ? 'activa' : ''}" />
        `).join('')}
      </div>`
    : '';

  const campoNotaHTML = producto.personalizable
    ? `<div class="campo-personalizacion">
        <label for="nota-producto">${t.notaLabel}</label>
        <textarea id="nota-producto" rows="2" placeholder="${placeholderNotaVisible}"></textarea>
      </div>`
    : '';

  contenedorDetalle.innerHTML = `
    <div class="detalle-galeria">
      <div class="detalle-imagen">
        ${imagenPrincipalHTML}
      </div>
      ${miniaturasHTML}
    </div>

    <div class="detalle-info">
      <span class="card-categoria">${traducirCategoria(producto.categoria)}</span>
      <h1>${nombreVisible}</h1>
      <p class="detalle-precio">${formatoMoneda(producto.precio)}</p>
      <p class="detalle-descripcion">${descripcionVisible}</p>

      ${campoNotaHTML}

      <div class="detalle-acciones">
        <input type="number" id="cantidad-detalle" value="1" min="1" max="50" />
        <button class="btn-agregar" id="btn-agregar-detalle">${t.agregarCarrito}</button>
      </div>
    </div>
  `;

  document.querySelectorAll('.miniatura').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const imgPrincipal = document.getElementById('imagen-principal');
      if (imgPrincipal) imgPrincipal.src = thumb.src;
      document.querySelectorAll('.miniatura').forEach((t) => t.classList.remove('activa'));
      thumb.classList.add('activa');
    });
  });

  document.getElementById('btn-agregar-detalle').addEventListener('click', () => {
    const cantidad = Math.max(1, Number(document.getElementById('cantidad-detalle').value));
    const inputNota = document.getElementById('nota-producto');
    const nota = inputNota ? inputNota.value.trim() : '';

    const existente = carrito.find((item) => item.id === producto.id && (item.nota || '') === nota);
    if (existente) {
      existente.cantidad += cantidad;
    } else {
      carrito.push({ ...producto, cantidad, nota });
    }

    if (inputNota) inputNota.value = '';
    actualizarCarrito();
    toggleCarrito(true);
  });

  catalogoHeader.classList.add('oculto');
  gridProductos.classList.add('oculto');
  vistaDetalle.classList.remove('oculto');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cerrarDetalleProducto(desdeHistorial = false) {
  productoDetalleActualId = null;
  vistaDetalle.classList.add('oculto');
  catalogoHeader.classList.remove('oculto');
  gridProductos.classList.remove('oculto');

  if (!desdeHistorial && window.location.hash.startsWith('#producto-')) {
    history.back();
  }
}

window.addEventListener('popstate', (e) => {
  if (e.state && e.state.vista === 'detalle') {
    abrirDetalleProducto(e.state.id, false);
  } else {
    cerrarDetalleProducto(true);
  }
});

btnVolver.addEventListener('click', () => cerrarDetalleProducto(false));
document.querySelector('.logo').addEventListener('click', () => cerrarDetalleProducto(false));
enlaces.forEach((enlace) => enlace.addEventListener('click', () => cerrarDetalleProducto(false)));

function actualizarIndicadorFiltros() {
  const texto = buscador.value.trim();
  const categoria = filtroCategoria.value;
  const t = traducciones[idiomaActual];
  const activos = [];

  if (categoria !== 'todos') activos.push(traducirCategoria(categoria));
  if (texto !== '') activos.push(`"${texto}"`);

  if (activos.length > 0) {
    estadoFiltros.classList.add('activo');
    textoFiltros.textContent = `${t.filtrosActivos} ${activos.join(' + ')}`;
    btnLimpiarFiltros.classList.remove('oculto');
  } else {
    estadoFiltros.classList.remove('activo');
    textoFiltros.textContent = t.sinFiltros;
    btnLimpiarFiltros.classList.add('oculto');
  }
}

btnLimpiarFiltros.addEventListener('click', () => {
  if (categoriaPaginaActual) {
    window.location.href = 'index.html';
    return;
  }

  buscador.value = '';
  filtroCategoria.value = 'todos';
  filtrarCatalogo();
});

function filtrarCatalogo() {
  const texto = buscador.value.toLowerCase().trim();
  const categoria = categoriaPaginaActual || filtroCategoria.value;

  actualizarIndicadorFiltros();

  const filtrados = productos.filter((p) => {
    const coincideTexto = p.nombre.toLowerCase().includes(texto) ||
      (p.nombre_en && p.nombre_en.toLowerCase().includes(texto));
    const coincideCat = categoria === 'todos' || p.categoria === categoria;
    return coincideTexto && coincideCat;
  });

  renderizarProductos(filtrados);
}

buscador.addEventListener('input', filtrarCatalogo);
filtroCategoria.addEventListener('change', () => {
  const categoriaSeleccionada = filtroCategoria.value;
  const pagina = categoriaSeleccionada === 'todos'
    ? 'index.html'
    : paginasCategoria[categoriaSeleccionada];

  if (!pagina) return;

  const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
  if (paginaActual === pagina) {
    filtrarCatalogo();
    return;
  }

  window.location.href = pagina;
});

/* =========================================
   4. LÓGICA DEL CARRITO DE COMPRAS
   ========================================= */
let carrito = JSON.parse(localStorage.getItem('ska_carrito')) || [];

const carritoDrawer = document.getElementById('carrito-drawer');
const overlay = document.getElementById('overlay');
const btnAbrirCarrito = document.getElementById('btn-abrir-carrito');
const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');
const carritoItems = document.getElementById('carrito-items');
const contadorCarrito = document.getElementById('contador-carrito');
const carritoTotal = document.getElementById('carrito-total');
const btnVaciar = document.getElementById('btn-vaciar');
const btnFinalizar = document.getElementById('btn-finalizar');

function toggleCarrito(abrir) {
  carritoDrawer.classList.toggle('activo', abrir);
  overlay.classList.toggle('activo', abrir);
  carritoDrawer.setAttribute('aria-hidden', !abrir);
}

btnAbrirCarrito.addEventListener('click', () => toggleCarrito(true));
btnCerrarCarrito.addEventListener('click', () => toggleCarrito(false));
overlay.addEventListener('click', () => toggleCarrito(false));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    cerrarMenu();
    toggleCarrito(false);
  }
});

gridProductos.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-agregar')) {
    const id = Number(e.target.dataset.id);
    agregarAlCarrito(id);
    return;
  }

  const disparadorDetalle = e.target.closest('.ver-detalle');
  if (disparadorDetalle) {
    const id = Number(disparadorDetalle.dataset.id);
    abrirDetalleProducto(id);
  }
});

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === id && !(item.nota));

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1, nota: '' });
  }

  actualizarCarrito();
}

function cambiarCantidad(index, delta) {
  const item = carrito[index];
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito.splice(index, 1);
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  localStorage.setItem('ska_carrito', JSON.stringify(carrito));
  carritoItems.innerHTML = '';

  let totalUnidades = 0;
  let totalPrecio = 0;

  if (carrito.length === 0) {
    carritoItems.innerHTML = `<p>${traducciones[idiomaActual].carritoVacio}</p>`;
  } else {
    carrito.forEach((item, index) => {
      totalUnidades += item.cantidad;
      totalPrecio += item.precio * item.cantidad;
      const nombreVisible = obtenerTextoProducto(item, 'nombre');

      const div = document.createElement('div');
      div.className = 'item-carrito';
      div.innerHTML = `
        <div>
          <strong>${nombreVisible}</strong>
          ${item.nota ? `<p class="nota-carrito">📝 ${item.nota}</p>` : ''}
          <p>${formatoMoneda(item.precio)} c/u</p>
        </div>
        <div class="item-controles">
          <button onclick="cambiarCantidad(${index}, -1)">-</button>
          <span>${item.cantidad}</span>
          <button onclick="cambiarCantidad(${index}, 1)">+</button>
        </div>
      `;
      carritoItems.appendChild(div);
    });
  }

  contadorCarrito.textContent = totalUnidades;
  carritoTotal.textContent = formatoMoneda(totalPrecio);
}

btnVaciar.addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

btnFinalizar.addEventListener('click', () => {
  const t = traducciones[idiomaActual];
  if (carrito.length === 0) return alert(t.alertaVacio);

  const telefono = '50686499187';
  let mensaje = `${t.saludoWhatsapp}\n\n`;

  carrito.forEach((item) => {
    const nombreVisible = obtenerTextoProducto(item, 'nombre');
    const detalleNota = item.nota ? ` [${t.notaEtiqueta}: ${item.nota}]` : '';
    mensaje += `- ${item.cantidad}x ${nombreVisible}${detalleNota} (${formatoMoneda(item.precio * item.cantidad)})\n`;
  });

  mensaje += `\n*Total:* ${carritoTotal.textContent}`;

  const urlWhatsApp = 'https://wa.me/' + telefono + '?text=' + encodeURIComponent(mensaje);
  window.open(urlWhatsApp, '_blank');
});

/* =========================================
   5. APLICAR IDIOMA E INICIALIZACIÓN
   ========================================= */
function aplicarIdioma(lang) {
  idiomaActual = lang;
  localStorage.setItem('ska_idioma', lang);
  document.documentElement.lang = lang;
  labelIdioma.textContent = lang === 'es' ? 'EN' : 'ES';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const clave = el.dataset.i18n;
    if (traducciones[lang][clave]) el.textContent = traducciones[lang][clave];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const clave = el.dataset.i18nPlaceholder;
    if (traducciones[lang][clave]) el.placeholder = traducciones[lang][clave];
  });

  Array.from(filtroCategoria.options).forEach((opt) => {
    if (opt.value !== 'todos') {
      opt.textContent = traducirCategoria(opt.value);
    }
  });

  actualizarIndicadorFiltros();
  if (productos.length > 0) filtrarCatalogo();

  if (!vistaDetalle.classList.contains('oculto') && productoDetalleActualId) {
    abrirDetalleProducto(productoDetalleActualId, false);
  }

  actualizarCarrito();
}

btnIdioma.addEventListener('click', () => {
  aplicarIdioma(idiomaActual === 'es' ? 'en' : 'es');
});

aplicarTema(localStorage.getItem('ska_tema') === 'oscuro');
aplicarIdioma(idiomaActual);
cargarCatalogoDesdeJSON();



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
   2. CONFIGURACIÓN Y CARGA DE ARCHIVOS JSON
   ========================================= */
const archivosCategorias = ['fotoImanes', 'estimulacion-temprana'];
let productos = [];

const gridProductos = document.getElementById('grid-productos');
const buscador = document.getElementById('buscador');
const filtroCategoria = document.getElementById('filtro-categoria');

const formatoMoneda = (valor) => `₡${valor.toLocaleString('es-CR')}`;

async function cargarCatalogoDesdeJSON() {
  gridProductos.innerHTML = '<p>Cargando productos...</p>';

  try {
    const promesas = archivosCategorias.map(async (categoria) => {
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
    renderizarProductos(productos);

    if (window.location.hash.startsWith('#producto-')) {
      const idInicial = Number(window.location.hash.replace('#producto-', ''));
      if (idInicial) abrirDetalleProducto(idInicial, false);
    }
  } catch (error) {
    console.error('Error al cargar el catálogo:', error);
    gridProductos.innerHTML = `
      <p>No se pudieron cargar los productos. Asegúrate de abrir el proyecto con un servidor local (como Live Server).</p>
    `;
  }
}

function llenarSelectCategorias() {
  archivosCategorias.forEach((cat) => {
    const opcion = document.createElement('option');
    opcion.value = cat;
    opcion.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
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

  if (lista.length === 0) {
    gridProductos.innerHTML = '<p>No se encontraron productos con ese criterio.</p>';
    return;
  }

  lista.forEach((prod) => {
    const card = document.createElement('article');
    card.className = 'card-producto';

    const mediaHTML = prod.imagen
      ? `<img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy" onerror="this.parentElement.innerHTML = crearPlaceholderHTML('${prod.nombre.replace(/'/g, "\\'")}')" />`
      : crearPlaceholderHTML(prod.nombre);

    card.innerHTML = `
      <div class="card-media ver-detalle" data-id="${prod.id}">
        ${mediaHTML}
      </div>
      <div class="card-info">
        <span class="card-categoria">${prod.categoria}</span>
        <h3 class="link-titulo ver-detalle" data-id="${prod.id}">${prod.nombre}</h3>
        <p class="card-precio">${formatoMoneda(prod.precio)}</p>
        <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
      </div>
    `;
    gridProductos.appendChild(card);
  });
}

function abrirDetalleProducto(id, guardarHistorial = true) {
  const producto = productos.find((p) => p.id === id);
  if (!producto) return;

  if (guardarHistorial) {
    history.pushState({ vista: 'detalle', id }, '', `#producto-${id}`);
  }

  const listaFotos = (producto.imagenes && producto.imagenes.length > 0)
    ? producto.imagenes
    : (producto.imagen ? [producto.imagen] : []);

  const imagenPrincipalHTML = listaFotos.length > 0
    ? `<img id="imagen-principal" src="${listaFotos[0]}" alt="${producto.nombre}" onerror="this.parentElement.innerHTML = crearPlaceholderHTML('${producto.nombre.replace(/'/g, "\\'")}')" />`
    : crearPlaceholderHTML(producto.nombre);

  const miniaturasHTML = listaFotos.length > 1
    ? `<div class="galeria-miniaturas">
        ${listaFotos.map((url, idx) => `
          <img src="${url}" alt="Vista ${idx + 1}" class="miniatura ${idx === 0 ? 'activa' : ''}" />
        `).join('')}
      </div>`
    : '';

  const campoNotaHTML = producto.personalizable
    ? `<div class="campo-personalizacion">
        <label for="nota-producto">Personalización o detalles del pedido (opcional):</label>
        <textarea id="nota-producto" rows="2" placeholder="${producto.placeholderNota || 'Escribe aquí detalles como tamaño, diseño o mensaje...'}"></textarea>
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
      <span class="card-categoria">${producto.categoria}</span>
      <h1>${producto.nombre}</h1>
      <p class="detalle-precio">${formatoMoneda(producto.precio)}</p>
      <p class="detalle-descripcion">
        ${producto.descripcion || 'Producto disponible en SKA Solution. Contáctanos para más detalles o personalización.'}
      </p>

      ${campoNotaHTML}

      <div class="detalle-acciones">
        <input type="number" id="cantidad-detalle" value="1" min="1" max="50" />
        <button class="btn-agregar" id="btn-agregar-detalle">Agregar al carrito</button>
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

function filtrarCatalogo() {
  const texto = buscador.value.toLowerCase().trim();
  const categoria = filtroCategoria.value;

  const filtrados = productos.filter((p) => {
    const coincideTexto = p.nombre.toLowerCase().includes(texto);
    const coincideCat = categoria === 'todos' || p.categoria === categoria;
    return coincideTexto && coincideCat;
  });

  renderizarProductos(filtrados);
}

buscador.addEventListener('input', filtrarCatalogo);
filtroCategoria.addEventListener('change', filtrarCatalogo);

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
    carritoItems.innerHTML = '<p>Tu carrito está vacío.</p>';
  } else {
    carrito.forEach((item, index) => {
      totalUnidades += item.cantidad;
      totalPrecio += item.precio * item.cantidad;

      const div = document.createElement('div');
      div.className = 'item-carrito';
      div.innerHTML = `
        <div>
          <strong>${item.nombre}</strong>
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
  if (carrito.length === 0) return alert('Agrega productos antes de pedir.');

  const telefono = '50686499187';
  let mensaje = 'Hola SKA Solution, me gustaría hacer el siguiente pedido:\n\n';

  carrito.forEach((item) => {
    const detalleNota = item.nota ? ` [Nota: ${item.nota}]` : '';
    mensaje += `- ${item.cantidad}x ${item.nombre}${detalleNota} (${formatoMoneda(item.precio * item.cantidad)})\n`;
  });

  mensaje += `\n*Total:* ${carritoTotal.textContent}`;

  const urlWhatsApp = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(urlWhatsApp, '_blank');
});



/* =========================================
   5. INICIALIZACIÓN
   ========================================= */
cargarCatalogoDesdeJSON();
actualizarCarrito();


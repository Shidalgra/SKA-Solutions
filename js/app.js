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
const archivosCategorias = ['fotoImanes','estimulacion-temprana'];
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
   3. RENDERIZADO Y FILTROS DEL CATÁLOGO
   ========================================= */
function crearPlaceholderHTML(nombre) {
  return `
    <div class="img-placeholder">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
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
      <a href="producto.html?id=${prod.id}" class="card-media">
        ${mediaHTML}
      </a>
      <div class="card-info">
        <span class="card-categoria">${prod.categoria}</span>
        <h3><a href="producto.html?id=${prod.id}" class="link-titulo">${prod.nombre}</a></h3>
        <p class="card-precio">${formatoMoneda(prod.precio)}</p>
        <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
      </div>
    `;
    gridProductos.appendChild(card);
  });
}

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
  }
});

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  const existente = carrito.find((item) => item.id === id);

  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarCarrito();
  // Se eliminó toggleCarrito(true); para que no se abra automáticamente
}


function cambiarCantidad(id, delta) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((i) => i.id !== id);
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
    carrito.forEach((item) => {
      totalUnidades += item.cantidad;
      totalPrecio += item.precio * item.cantidad;

      const div = document.createElement('div');
      div.className = 'item-carrito';
      div.innerHTML = `
        <div>
          <strong>${item.nombre}</strong>
          <p>${formatoMoneda(item.precio)} c/u</p>
        </div>
        <div class="item-controles">
          <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
          <span>${item.cantidad}</span>
          <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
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

  const telefono = '50686499187'; // Cambia esto por tu número real con código de país
  let mensaje = 'Hola SKA Solution, me gustaría hacer el siguiente pedido:%0A%0A';

  carrito.forEach((item) => {
    mensaje += `- ${item.cantidad}x ${item.nombre} (${formatoMoneda(item.precio * item.cantidad)})%0A`;
  });

  mensaje += `%0A*Total:* ${carritoTotal.textContent}`;
  window.open(`https://wa.me/${telefono}?text=${mensaje}`, '_blank');
});

/* =========================================
   5. INICIALIZACIÓN
   ========================================= */
cargarCatalogoDesdeJSON();
actualizarCarrito();

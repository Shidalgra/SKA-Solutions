/* =========================================
   1. MENÚ Y CARRITO COMPARTIDO
   ========================================= */
const btnMenu = document.getElementById('btn-menu');
const navLinks = document.getElementById('nav-links');
btnMenu.addEventListener('click', () => {
  const abierto = navLinks.classList.toggle('activo');
  btnMenu.classList.toggle('activo', abierto);
});

let carrito = JSON.parse(localStorage.getItem('ska_carrito')) || [];
const carritoDrawer = document.getElementById('carrito-drawer');
const overlay = document.getElementById('overlay');
const carritoItems = document.getElementById('carrito-items');
const contadorCarrito = document.getElementById('contador-carrito');
const carritoTotal = document.getElementById('carrito-total');

const formatoMoneda = (valor) => `₡${valor.toLocaleString('es-CR')}`;

function toggleCarrito(abrir) {
  carritoDrawer.classList.toggle('activo', abrir);
  overlay.classList.toggle('activo', abrir);
}

document.getElementById('btn-abrir-carrito').addEventListener('click', () => toggleCarrito(true));
document.getElementById('btn-cerrar-carrito').addEventListener('click', () => toggleCarrito(false));
overlay.addEventListener('click', () => toggleCarrito(false));

function cambiarCantidad(id, delta) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) carrito = carrito.filter((i) => i.id !== id);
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
      carritoItems.innerHTML += `
        <div class="item-carrito">
          <div>
            <strong>${item.nombre}</strong>
            <p>${formatoMoneda(item.precio)} c/u</p>
          </div>
          <div class="item-controles">
            <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
            <span>${item.cantidad}</span>
            <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
          </div>
        </div>
      `;
    });
  }
  contadorCarrito.textContent = totalUnidades;
  carritoTotal.textContent = formatoMoneda(totalPrecio);
}

document.getElementById('btn-vaciar').addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

document.getElementById('btn-finalizar').addEventListener('click', () => {
  if (carrito.length === 0) return alert('Agrega productos antes de pedir.');
  const telefono = '50686499187';
  let mensaje = 'Hola SKA Solution, me gustaría hacer el siguiente pedido:%0A%0A';
  carrito.forEach((item) => {
    mensaje += `- ${item.cantidad}x ${item.nombre} (${formatoMoneda(item.precio * item.cantidad)})%0A`;
  });
  mensaje += `%0A*Total:* ${carritoTotal.textContent}`;
  window.open(`https://wa.me{telefono}?text=${mensaje}`, '_blank');
});

/* =========================================
   2. CARGAR DETALLE DEL PRODUCTO POR ID
   ========================================= */
const archivosCategorias = ['fotoImanes', 'Estimulacion-temprana', 'accesories', 'software'];
const contenedorDetalle = document.getElementById('detalle-producto');

async function cargarDetalleProducto() {
  const params = new URLSearchParams(window.location.search);
  const idBuscado = Number(params.get('id'));

  if (!idBuscado) {
    contenedorDetalle.innerHTML = '<p>Producto no especificado.</p>';
    return;
  }

  try {
    const promesas = archivosCategorias.map(async (cat) => {
      const res = await fetch(`data/${cat}.json`);
      if (!res.ok) return [];
      const items = await res.json();
      return items.map((p) => ({ ...p, categoria: cat }));
    });

    const todos = (await Promise.all(promesas)).flat();
    const producto = todos.find((p) => p.id === idBuscado);

    if (!producto) {
      contenedorDetalle.innerHTML = '<p>Producto no encontrado.</p>';
      return;
    }

    document.title = `${producto.nombre} | SKA Solution`;

    contenedorDetalle.innerHTML = `
      <div class="detalle-imagen">
        <img src="${producto.imagen}" alt="${producto.nombre}" />
      </div>
      <div class="detalle-info">
        <span class="card-categoria">${producto.categoria}</span>
        <h1>${producto.nombre}</h1>
        <p class="detalle-precio">${formatoMoneda(producto.precio)}</p>
        <p class="detalle-descripcion">
          ${producto.descripcion || 'Producto disponible en SKA Solution. Contáctanos para más detalles o personalización.'}
        </p>
        <div class="detalle-acciones">
          <input type="number" id="cantidad-detalle" value="1" min="1" max="50" />
          <button class="btn-agregar" id="btn-agregar-detalle">Agregar al carrito</button>
        </div>
      </div>
    `;

    document.getElementById('btn-agregar-detalle').addEventListener('click', () => {
      const cantidad = Math.max(1, Number(document.getElementById('cantidad-detalle').value));
      const existente = carrito.find((item) => item.id === producto.id);

      if (existente) {
        existente.cantidad += cantidad;
      } else {
        carrito.push({ ...producto, cantidad });
      }
      actualizarCarrito();
      toggleCarrito(true);
    });
  } catch (err) {
    console.error(err);
    contenedorDetalle.innerHTML = '<p>Error al cargar la información del producto.</p>';
  }
}

cargarDetalleProducto();
actualizarCarrito();

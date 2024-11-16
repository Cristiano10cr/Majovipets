// Seleccionamos todos los botones de "Añadir al Carrito"
const botonesAñadir = document.querySelectorAll('button');

// Creamos un array para almacenar los productos del carrito
let carrito = [];

// Función para añadir productos al carrito
function añadirAlCarrito(nombreProducto, precioProducto) {
    const producto = {
        nombre: nombreProducto,
        precio: precioProducto
    };
    carrito.push(producto);
    actualizarCarrito();
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    listaCarrito.innerHTML = ''; // Limpiamos la lista actual

    // Añadimos cada producto del carrito a la lista
    carrito.forEach((producto, index) => {
        const li = document.createElement('li');
        li.textContent = `${producto.nombre} - $${producto.precio.toFixed(2)}`;
        listaCarrito.appendChild(li);
    });
}

// Añadimos eventos a cada botón
botonesAñadir.forEach((boton) => {
    boton.addEventListener('click', (e) => {
        const productoElemento = e.target.parentElement; // Obtenemos el elemento padre (producto)
        const nombreProducto = productoElemento.querySelector('h3').textContent; // Obtenemos el nombre del producto
        const precioProducto = parseFloat(productoElemento.querySelector('p').textContent.replace('Precio: $', '')); // Obtenemos el precio del producto

        añadirAlCarrito(nombreProducto, precioProducto); // Llamamos a la función para añadir al carrito
    });
});

// Evento para el botón de comprar
document.getElementById('comprar').addEventListener('click', () => {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Añade productos antes de comprar.');
    } else {
        alert('Gracias por tu compra!');
        carrito = []; // Limpiamos el carrito
        actualizarCarrito(); // Actualizamos la visualización del carrito
    }
});
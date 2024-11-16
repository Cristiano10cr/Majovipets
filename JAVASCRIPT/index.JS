// Inicializa el carrito de compras
let carrito = [];

// Función para añadir un producto al carrito
function añadirAlCarrito(producto) {
    carrito.push(producto);
    actualizarCarrito();
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    listaCarrito.innerHTML = ''; // Limpia la lista actual

    carrito.forEach((producto, index) => {
        const li = document.createElement('li');
        li.textContent = `${producto.nombre} - Precio: $${producto.precio}`;
        listaCarrito.appendChild(li);
    });
}

// Función para manejar el evento de añadir al carrito
function manejarBotones() {
    const botones = document.querySelectorAll('.producto button');
    botones.forEach((boton, index) => {
        boton.addEventListener('click', () => {
            const nombre = boton.parentElement.querySelector('h3').textContent;
            const precio = parseFloat(boton.parentElement.querySelector('p').textContent.replace('Precio: $', ''));
            añadirAlCarrito({ nombre, precio });
        });
    });
}

// Función para cargar el carrito desde el almacenamiento local
function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
}

// Función para guardar el carrito en el almacenamiento local
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Evento para guardar el carrito al salir de la página
window.addEventListener('beforeunload', guardarCarrito);

// Cargar el carrito al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarCarrito();
    manejarBotones();
});
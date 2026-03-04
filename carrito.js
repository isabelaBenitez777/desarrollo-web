document.addEventListener("DOMContentLoaded", () => {

    const listaCarrito = document.getElementById("lista-carrito"); //crea variable para el elemento del carrito
    const totalElemento = document.getElementById("total"); //crea variabk
    const botonFinalizar = document.getElementById("finalizar");

    let carrito = JSON.parse(localStorage.getItem("carrito")) || []; // Carga el carrito desde localStorage o inicia uno nuevo

    function guardar() {
        localStorage.setItem("carrito", JSON.stringify(carrito));
    }
    function renderCarrito() {
        if(!listaCarrito)return;

        if (carrito.length === 0) {
            listaCarrito.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío.</p>`;
            totalElemento.textContent = "$0";
            return;
        }

        listaCarrito.innerHTML = carrito.map(producto => {
            const subtotal = producto.precio;
            return `
                <div class="carrito-item" data-id="${producto.id}">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                    <div class="item-info">
                        <h3>${producto.nombre}</h3>
                        <p class="item-desc">${producto.descripcion}</p>
                        <p class="item-precio">$${producto.precio.toLocaleString()} c/u</p>
                    </div>
                    <div class="item-controles">
                        <button class="btn-menos" onclick="cambiarCantidad(${producto.id}, -1)">−</button>
                        <span class="cantidad">${producto.cantidad}</span>
                        <button class="btn-mas" onclick="cambiarCantidad(${producto.id}, 1)">+</button>
                    </div>
                    <div class="item-subtotal">
                        <p>$${subtotal.toLocaleString()}</p>
                        <button class="btn-eliminar" onclick="eliminarProducto(${producto.id})">✕</button>
                    </div>
                </div>
            `;
        }).join("");

        actualizarTotal();
    }
    function actualizarTotal() {
        const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
        totalElemento.textContent = "$" + total.toLocaleString();
    }

    window.cambiarCantidad = (id, delta) => {
        const item = carrito.find(p => p.id === id);
        if (!item) return;

        item.cantidad += delta;

        if (item.cantidad <= 0) {
            carrito = carrito.filter(p => p.id !== id);
        }

        guardar();
        renderCarrito();
    };

    window.eliminarProducto = (id) => {
        carrito = carrito.filter(p => p.id !== id);
        guardar();
        renderCarrito();
    };

     if (botonFinalizar) {
        botonFinalizar.addEventListener("click", () => {
            if (carrito.length === 0) {
                mostrarVentanaEmergente("Tu carrito está vacío");
                return;
            }

            mostrarVentanaEmergente("¡Compra finalizada con éxito!");
            localStorage.removeItem("carrito");
            carrito = [];
            renderCarrito();
        });
    }

    renderCarrito();
});
function mostrarVentanaEmergente(mensaje) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = mensaje;
    toast.classList.add("mostrar");

    setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 2500);
}
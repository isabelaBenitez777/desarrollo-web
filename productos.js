const productos = [ //Es una lista (array) que guarda todos tus productos
    {
        id: 1,
        nombre: "RUBÍ CLÁSICO",
        precio: 800000,
        imagen: "imagenes/Vino1.png",
        descripcion: "Intenso, profundo y perfectamente equilibrado."
    },
    {
        id: 2,
        nombre: "LUNA RESERVA",
        precio: 950000,
        imagen:"imagenes/Vino2.png",
        descripcion: "Notas suaves con un final delicadamente persistente."
    },
    {
        id: 3,
        nombre: "CARMESÍ NOIR",
        precio: 1200000,
        imagen: "imagenes/Vino3.png",
        descripcion: "Aromas oscuros, carácter seductor."
    },
    {
        id: 4,
        nombre: "ROSÉ ÉTERNO",
        precio: 4000,
        imagen: "imagenes/Vino4.png",
        descripcion: "Fresco, ligero y sutilmente floral."
    },
    {
        id: 5,
        nombre: "GRANATE SUPREMO",
        precio: 650000,
        imagen: "imagenes/Vino5.png",
        descripcion: "Set de bolígrafos de tinta suave en colores básicos (negro, azul y rojo)."
    },
    {
        id: 6,
        nombre: "VELA DORADA",
        precio: 1100000,
        imagen: "imagenes/Vino6.png",
        descripcion: "Suave al inicio, brillante al final."
    },
    {
        id: 7,
        nombre: "SOMBRA TINTO",
        precio: 15000,
        imagen: "imagenes/Vino7.png",
        descripcion: "Set de pastillas de colores vibrantes y fácil dilución, ideales para iniciación artística."
    },
    {
        id: 8,
        nombre: "Pintura",
        precio: 8000,
        imagen: "imagenes/pintura.png",
        descripcion: "Frasco de pintura acrílica de alta pigmentación, perfecta para cartón, madera y papel."
    },
];

function renderProductos(lista) { //
    const contenedor = document.getElementById("contenedor-productos");
    if (!contenedor) return; 

    if (lista.length === 0) {
        contenedor.innerHTML = "<p style='color:white;'>No se encontraron productos.</p>";
        return;
    }
    contenedor.innerHTML = lista.map(producto => ` 
        <div class="producto">
            <img src="${producto.imagen}" alt="${producto.nombre}"> 
            <h3>${producto.nombre}</h3>
            <p class="precio">$${producto.precio.toLocaleString()}</p>
            <p>${producto.descripcion}</p>
            <button onclick="agregarAlCarrito(${producto.id})">
                AGREGAR AL CARRITO
            </button>
        </div>
    `).join("");
}

function agregarAlCarrito(id) { 
    const producto = productos.find(p => p.id === id);
    if (!producto) { alert("Producto no encontrado."); return; }

    let carrito = JSON.parse(localStorage.getItem("carrito")) || []; 
    const existente = carrito.find(p => p.id === id); 
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

document.addEventListener("DOMContentLoaded", () => {
    renderProductos(productos);

    const inputBuscar = document.querySelector(".buscador input"); //
    if (inputBuscar) { 
        inputBuscar.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase(); 
            const filtrados = productos.filter(p =>  
                p.nombre.toLowerCase().includes(query) ||
                p.descripcion.toLowerCase().includes(query)
            );
            renderProductos(filtrados);
        });
    }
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
const btn = document.querySelector('.contacto-btn');
  const popup = document.querySelector('.contacto-popup');

  btn.addEventListener('click', function(e) {
    e.stopPropagation();
    popup.classList.toggle('activo');
  });

  document.addEventListener('click', function() {
    popup.classList.remove('activo');
  });

  popup.addEventListener('click', function(e) {
    e.stopPropagation();
  });
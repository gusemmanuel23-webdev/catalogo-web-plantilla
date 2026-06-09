export default function renderizarProductos(productos, contenedorId, alAgregarProducto) {
    const contenedor = document.getElementById(contenedorId);
    
    if (!contenedor) {
        console.error(`No se encontró el contenedor con ID: ${contenedorId}`);
        return;
    }
    
    // Limpiamos el contenedor por si había algo antes
    contenedor.innerHTML = "";

    // Si no hay productos, mostramos un mensaje de aviso
    if (productos.length === 0) {
        contenedor.innerHTML = `<p class="mensaje-vacio">No hay productos disponibles en este momento.</p>`;
        return;
    }

    // Recorremos cada producto y creamos su tarjeta
    productos.forEach(producto => {
        const card = document.createElement("div");
        card.classList.add("producto-card");

        card.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio.toLocaleString('es-AR')}</p>
            <button class="btn-agregar">Agregar al Carrito</button>
        `;

        // Escuchamos el clic de este botón específico y pasamos el ID del producto al callback
        const boton = card.querySelector(".btn-agregar");
        boton.addEventListener("click", () => {
            alAgregarProducto(producto.id);
        });

        // Insertamos la tarjeta en la grilla del catálogo
        contenedor.appendChild(card);
    });
}
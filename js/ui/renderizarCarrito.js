export default function renderizarCarrito(
  carrito,
  listaId,
  totalId,
  contadorId,
  alEliminarProducto,
) {
  const lista = document.getElementById(listaId);
  const totalSpan = document.getElementById(totalId);
  const contadorSpan = document.getElementById(contadorId);

  if (!lista || !totalSpan || !contadorSpan) return;

  lista.innerHTML = "";
  let totalAcumulado = 0;
  let cantidadProductosTotal = 0;

  if (carrito.length === 0) {
    lista.innerHTML = `<li class="carrito-vacio-txt">Tu carrito está vacío.</li>`;
    totalSpan.innerText = "0";
    contadorSpan.innerText = "0";
    return;
  }

  carrito.forEach((item) => {
    const subtotal = item.precio * item.cantidad;
    totalAcumulado += subtotal;
    cantidadProductosTotal += item.cantidad;

    const li = document.createElement("li");
    li.classList.add("carrito-item");

    // Agregamos un contenedor para el botón de eliminar a la derecha
    li.innerHTML = `
            <div class="item-info">
                <span class="item-nombre">${item.nombre}</span>
                <span class="item-cantidad">x${item.cantidad}</span>
            </div>
            <div class="item-precio-acciones">
                <span class="item-precio">$${subtotal.toLocaleString("es-AR")}</span>
                <button class="btn-eliminar-item" data-id="${item.id}" aria-label="Eliminar">
    <svg viewBox="0 0 24 24" class="icono-eliminar-svg">
        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
    </svg>
</button>
            </div>
        `;

    // Escuchamos el clic en el tachito de basura de este producto específico
    const botonEliminar = li.querySelector(".btn-eliminar-item");
    botonEliminar.addEventListener("click", () => {
      alEliminarProducto(item.id);
    });

    lista.appendChild(li);
  });

  totalSpan.innerText = totalAcumulado.toLocaleString("es-AR");
  contadorSpan.innerText = cantidadProductosTotal;
}

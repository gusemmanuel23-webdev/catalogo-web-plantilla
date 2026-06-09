import { getCarrito, setCarrito } from './estadoCarrito.js';
import guardarCarritoStorage from '../storage/guardarCarrito.js';

export default function eliminarProducto(idProducto) {
    let carritoActual = getCarrito();
    
    // Buscamos el índice del producto en el carrito
    const index = carritoActual.findIndex(item => item.id === idProducto);

    if (index !== -1) {
        // Si hay más de uno, restamos la cantidad
        if (carritoActual[index].cantidad > 1) {
            carritoActual[index].cantidad--;
        } else {
            // Si queda solo uno, lo eliminamos por completo del array
            carritoActual.splice(index, 1);
        }
    }

    // Guardamos los cambios en LocalStorage y actualizamos la memoria
    guardarCarritoStorage(carritoActual);
    setCarrito(carritoActual);

    return carritoActual;
}
import { getCarrito, setCarrito } from './estadoCarrito.js';
import guardarCarritoStorage from '../storage/guardarCarrito.js';

export default function agregarProducto(idProducto, listaProductos) {
    const carritoActual = getCarrito();
    
    // Buscamos si el producto ya existe en el carrito
    const productoEnCarrito = carritoActual.find(item => item.id === idProducto);

    if (productoEnCarrito) {
        // Si existe, incrementamos su cantidad
        productoEnCarrito.cantidad++;
    } else {
        // Si no existe, buscamos el objeto original en el catálogo de productos
        const productoOriginal = listaProductos.find(p => p.id === idProducto);
        
        if (productoOriginal) {
            // Lo añadimos al carrito con cantidad inicial de 1
            carritoActual.push({ ...productoOriginal, cantidad: 1 });
        }
    }

    // Impactamos los cambios en LocalStorage y en nuestro estado en memoria
    guardarCarritoStorage(carritoActual);
    setCarrito(carritoActual);

    return carritoActual;
}
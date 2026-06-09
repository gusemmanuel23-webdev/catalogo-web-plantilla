import { setCarrito } from './estadoCarrito.js';
import guardarCarritoStorage from '../storage/guardarCarrito.js';

export default function vaciarCarrito() {
    const carritoVacio = [];
    
    guardarCarritoStorage(carritoVacio);
    setCarrito(carritoVacio);
    
    return carritoVacio;
}
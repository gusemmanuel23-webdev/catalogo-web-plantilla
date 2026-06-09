import obtenerCarritoStorage from '../storage/obtenerCarrito.js';

// Inicializamos el carrito en memoria con lo que haya en LocalStorage
let carrito = obtenerCarritoStorage();

export function getCarrito() {
    return carrito;
}

export function setCarrito(nuevoCarrito) {
    carrito = nuevoCarrito;
}
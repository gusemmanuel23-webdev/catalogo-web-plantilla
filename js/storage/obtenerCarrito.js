export default function obtenerCarrito() {
    try {
        const carritoStorage = localStorage.getItem("carrito_db_whatsapp");
        return carritoStorage ? JSON.parse(carritoStorage) : [];
    } catch (error) {
        console.error("Error al leer desde LocalStorage, inicializando vacío:", error);
        return [];
    }
}
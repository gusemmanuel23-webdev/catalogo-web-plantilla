export default function guardarCarrito(carrito) {
    try {
        localStorage.setItem("carrito_db_whatsapp", JSON.stringify(carrito));
    } catch (error) {
        console.error("No se pudo guardar el carrito en LocalStorage:", error);
    }
}
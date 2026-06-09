export default async function obtenerProductos() {
    try {
        const response = await fetch('productos.json');
        
        if (!response.ok) {
            throw new Error(`Error al cargar el catálogo: ${response.status} ${response.statusText}`);
        }
        
        const productos = await response.json();
        return productos;
    } catch (error) {
        console.error("Error crítico en la capa de datos (API):", error);
        // Devolvemos un array vacío seguro para que la app no se rompa visualmente
        return [];
    }
}
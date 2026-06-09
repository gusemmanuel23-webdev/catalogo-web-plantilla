import { getCarrito } from './estadoCarrito.js';

export default function enviarWhatsApp(numeroTelefono, datosCliente) {
    const carrito = getCarrito();
    
    if (carrito.length === 0) return false;

    // 1. Estructura con emojis universales y caracteres estándar
    let mensaje = `*⭐ NUEVO PEDIDO WEB ⭐*\n`;
    mensaje += `----------------------------------------\n\n`;
    
    mensaje += `*👤 DATOS DE ENTREGA*\n`;
    mensaje += `• *Nombre:* ${datosCliente.nombre}\n`;
    mensaje += `• *Dirección:* ${datosCliente.direccion}\n\n`;
    
    mensaje += `*📦 DETALLE DE LA COMPRA*\n`;
    
    let totalPedido = 0;

    // 2. Usamos el guion clásico (-) y el signo mayor que (>) como flecha segura ( > )
    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        totalPedido += subtotal;
        mensaje += `- ${item.nombre} (x${item.cantidad}) > *$${subtotal.toLocaleString('es-AR')}*\n`;
    });

    mensaje += `\n----------------------------------------\n`;
    mensaje += `*💰 TOTAL A ABONAR:* *$${totalPedido.toLocaleString('es-AR')}*\n\n`;
    mensaje += `✅ _Quedo a la espera de los datos de pago para confirmar la compra._`;

    // 3. Empaquetado seguro
    const parametros = new URLSearchParams({
        phone: numeroTelefono,
        text: mensaje
    });

    const urlFinal = `https://api.whatsapp.com/send?${parametros.toString()}`;

    window.open(urlFinal, "_blank");
    
    return true;
}
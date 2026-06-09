// Importamos la configuración global
import { CONFIG } from "./config.js";

// Importamos la capa de datos y storage
import obtenerProductos from "./api/obtenerProductos.js";
import { getCarrito } from "./carrito/estadoCarrito.js";

// Importamos la lógica interna del negocio
import agregarProducto from "./carrito/agregarProducto.js";
import vaciarCarrito from "./carrito/vaciarCarrito.js";
import enviarWhatsApp from "./carrito/enviarWhatsApp.js";
import eliminarProducto from "./carrito/eliminarProducto.js";

// Importamos la capa de interfaz visual (UI)
import renderizarProductos from "./ui/renderizarProductos.js";
import renderizarCarrito from "./ui/renderizarCarrito.js";
import renderizarBotonFlotante from "./ui/renderizarBotonFlotante.js";

// Variable local para guardar el catálogo en memoria una vez descargado
let productosCatalogo = [];

function inicializarIdentidadComercio() {
  // Cambiamos el título del navegador dinámicamente
  document.title = `${CONFIG.NOMBRE_TIENDA} | ${CONFIG.SLOGAN_TIENDA}`;

  // Buscamos los elementos del Header e inyectamos los datos del cliente
  const marcaLogo = document.getElementById("logo-img");
  const marcaTitulo = document.querySelector(".logo");
  const marcaSlogan = document.querySelector(".sub-logo");

  if (marcaLogo) marcaLogo.src = CONFIG.URL_LOGO;
  if (marcaTitulo) marcaTitulo.innerText = CONFIG.NOMBRE_TIENDA;
  if (marcaSlogan) marcaSlogan.innerText = CONFIG.SLOGAN_TIENDA;

  // Inyección en Footer
  const txtSobre = document.getElementById("footer-sobre-txt");
  const txtDireccion = document.getElementById("footer-direccion");
  const txtHorario = document.getElementById("footer-horario");
  const linkIg = document.getElementById("link-instagram");
  const linkFb = document.getElementById("link-facebook");

  if (txtSobre) txtSobre.innerText = CONFIG.FOOTER_SOBRE_NOSOTROS;
  if (txtDireccion)
    txtDireccion.innerText = `📍 ${CONFIG.FOOTER_ATENCION_DIRECCION}`;
  if (txtHorario) txtHorario.innerText = `🕒 ${CONFIG.FOOTER_ATENCION_HORARIO}`;

  if (linkIg) linkIg.href = CONFIG.URL_INSTAGRAM;
  if (linkFb) linkFb.href = CONFIG.URL_FACEBOOK;

  // Copyright dinámico
  const footerBottom = document.querySelector(".footer-bottom p");
  if (footerBottom) {
    footerBottom.innerHTML = `&copy; 2026 ${CONFIG.NOMBRE_TIENDA}. Todos los derechos reservados.`;
  }
}

/**
 * Función principal que arranca la aplicación
 */
async function iniciarApp() {
  inicializarIdentidadComercio();

  // 1. Cargamos los productos desde el archivo JSON de forma asrónica
  productosCatalogo = await obtenerProductos();

  // 2. Traemos el estado inicial del carrito (lo que esté guardado en LocalStorage)
  const carritoInicial = getCarrito();

  // 3. Renderizamos la interfaz por primera vez con los datos iniciales
  actualizarVistaInterfaz(carritoInicial);

  renderizarProductos(
    productosCatalogo,
    CONFIG.ID_CONTENEDOR_PROD,
    (idSeleccionado) => {
      // Este callback se ejecuta cada vez que el usuario hace clic en "Agregar al Carrito"
      const nuevoCarrito = agregarProducto(idSeleccionado, productosCatalogo);
      actualizarVistaInterfaz(nuevoCarrito);

      // Opcional: Abre el carrito automáticamente al agregar un producto para mejorar la UX
      document
        .getElementById(CONFIG.ID_CARRITO_SIDEBAR)
        .classList.add("active");
    },
  );

  // 4. Inyectamos de forma aislada el botón flotante general de WhatsApp
  renderizarBotonFlotante(
    CONFIG.ID_BOTON_FLOTANTE_CONTENEDOR,
    CONFIG.TELEFONO_WHATSAPP,
    `¡Hola! Estoy visitando la web de ${CONFIG.NOMBRE_TIENDA} y me gustaría hacer una consulta.`,
  );

  // 5. Configuración de los Eventos de la Interfaz (Listeners)
  configurarEventosInterfaz();
}

/**
 * Centraliza la escucha de clics para abrir, cerrar y finalizar la compra
 */
function configurarEventosInterfaz() {
  const sidebarCarrito = document.getElementById(CONFIG.ID_CARRITO_SIDEBAR);
  const btnAbrir = document.getElementById(CONFIG.ID_BTN_ABRIR_CARRITO);
  const btnCerrar = document.getElementById(CONFIG.ID_BTN_CERRAR_CARRITO);
  const formulario = document.getElementById(CONFIG.ID_FORMULARIO_ENVIO);
  const btnFinalizar = document.getElementById(CONFIG.ID_BTN_FINALIZAR);

  // Abrir el panel del carrito
  if (btnAbrir && sidebarCarrito) {
    btnAbrir.addEventListener("click", () =>
      sidebarCarrito.classList.add("active"),
    );
  }

  // Cerrar el panel del carrito
  if (btnCerrar && sidebarCarrito) {
    btnCerrar.addEventListener("click", () =>
      sidebarCarrito.classList.remove("active"),
    );
  }

  // Acción del botón principal: Finalizar Pedido
  if (btnFinalizar) {
    btnFinalizar.addEventListener("click", (evento) => {
      // Validamos si el formulario de entrega tiene los campos requeridos completos
      if (!formulario.checkValidity()) {
        // Si está incompleto, disparamos las alertas nativas del navegador (ej: "Complete este campo")
        formulario.reportValidity();
        return;
      }

      // Recolectamos los datos que escribió el cliente
      const datosCliente = {
        nombre: document.getElementById("cliente-nombre").value.trim(),
        direccion: document.getElementById("cliente-direccion").value.trim(),
      };

      // Intentamos procesar y enviar el mensaje
      const pedidoEnviadoExitosamente = enviarWhatsApp(
        CONFIG.TELEFONO_WHATSAPP,
        datosCliente,
      );

      if (pedidoEnviadoExitosamente) {
        // Si se abrió WhatsApp con éxito, vaciamos el carrito y limpiamos el formulario
        const carritoLimpio = vaciarCarrito();
        actualizarVistaInterfaz(carritoLimpio);
        formulario.reset();
        sidebarCarrito.classList.remove("active"); // Ocultamos el carrito
      } else {
        alert(
          "Tu carrito está vacío. Agrega algún producto antes de finalizar.",
        );
      }
    });
  }
}

/**
 * Función auxiliar encargada de actualizar todos los componentes visuales del carrito a la vez
 */
function actualizarVistaInterfaz(carritoActual) {
  renderizarCarrito(
    carritoActual,
    CONFIG.ID_LISTA_CARRITO,
    CONFIG.ID_TOTAL_PRECIO,
    CONFIG.ID_CONTADOR_CARRITO,
    (idAEliminar) => {
      // Callback: Cuando se hace clic en el tachito, elimina y redibuja
      const nuevoCarrito = eliminarProducto(idAEliminar);
      actualizarVistaInterfaz(nuevoCarrito);
    },
  );
}

// Aseguramos que el código empiece a correr únicamente cuando el HTML esté 100% cargado
document.addEventListener("DOMContentLoaded", iniciarApp);

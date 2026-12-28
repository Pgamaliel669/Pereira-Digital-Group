// =====================================
// PEREIRA DIGITAL
// Archivo: app.js
// =====================================

// MENÚ MÓVIL

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "✕" : "☰";
});

// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// AÑO AUTOMÁTICO

document.getElementById("year").textContent =
  new Date().getFullYear();

// FORMULARIO DE CONTACTO

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const privacy = document.getElementById("privacy").checked;

  if (!name || !email || !service || !message || !privacy) {
    alert("Comprueba todos los campos del formulario.");
    return;
  }

  // CORREO PENDIENTE DE CONFIGURAR
  const destination = "TU_CORREO@EJEMPLO.COM";

  if (destination === "TU_CORREO@EJEMPLO.COM") {
    alert(
      "Formulario de demostración. " +
      "El sistema de recepción de solicitudes todavía no está configurado."
    );
    return;
  }

  const subject = encodeURIComponent(
    "Nueva solicitud - PEREIRA DIGITAL"
  );

  const body = encodeURIComponent(
    `Nombre: ${name}\n` +
    `Correo: ${email}\n` +
    `Servicio: ${service}\n` +
    `Mensaje: ${message}`
  );

  window.location.href =
    `mailto:${destination}?subject=${subject}&body=${body}`;
});

/* =====================================
   PEREIRA DIGITAL
   WEB CORPORATIVA V2.0
   ===================================== */

// DATOS OFICIALES DE CONTACTO

const COMPANY = {
  name: "PEREIRA DIGITAL",
  phone: "+34642519214",
  email: "pgamaliel669@gmail.com",
  whatsapp: "https://wa.me/34642519214"
};

// MENÚ MÓVIL

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Cerrar menú" : "Abrir menú"
  );

  menuButton.textContent = isOpen ? "✕" : "☰";
});

// CERRAR MENÚ AL NAVEGAR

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

// ANIMACIONES DE ENTRADA

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// FORMULARIO DE CONTACTO

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const privacy = document.getElementById("privacy").checked;

  if (!name || !email || !service || !message) {
    alert("Completa todos los campos.");
    return;
  }

  if (!privacy) {
    alert("Debes aceptar la información de privacidad.");
    return;
  }

  if (name.length > 100 || email.length > 150 || message.length > 2000) {
    alert("Comprueba la longitud de los campos.");
    return;
  }

  const subject = encodeURIComponent(
    "Nueva solicitud comercial - PEREIRA DIGITAL"
  );

  const body = encodeURIComponent(
    "NUEVA SOLICITUD COMERCIAL\n\n" +
    "Empresa: " + COMPANY.name + "\n" +
    "Nombre: " + name + "\n" +
    "Correo del cliente: " + email + "\n" +
    "Servicio solicitado: " + service + "\n\n" +
    "Descripción:\n" + message
  );

  const mailto =
    "mailto:" + COMPANY.email +
    "?subject=" + subject +
    "&body=" + body;

  window.location.href = mailto;
});

// CONTROL DE ENLACES EXTERNOS

document.querySelectorAll('a[target="_blank"]').forEach(link => {
  link.setAttribute("rel", "noopener noreferrer");
});

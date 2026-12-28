/* PEREIRA DIGITAL — app.js
   Menú móvil, año automático y formulario de demostración.
   Sin dependencias. */
(function () {
  "use strict";

  /* ---------- Menú móvil ---------- */
  var menuButton = document.getElementById("menuButton");
  var navLinks = document.getElementById("navLinks");

  function setMenu(open) {
    if (!menuButton || !navLinks) return;
    navLinks.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    menuButton.textContent = open ? "✕" : "☰";
  }

  function isMenuOpen() {
    return !!(navLinks && navLinks.classList.contains("open"));
  }

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    // Cerrar al pulsar cualquier enlace del menú.
    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    // Cerrar con Escape y al volver a un ancho de escritorio.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        menuButton.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && isMenuOpen()) setMenu(false);
    });
  }

  /* ---------- Año automático en el footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Formulario de contacto (demostración) ----------
     Todavía no hay correo ni servidor configurado: se valida en el
     navegador y se avisa de que es una demostración. No se envía ni
     se guarda ningún dato. */
  var form = document.getElementById("contactForm");

  if (form) {
    var message = document.createElement("p");
    message.className = "form-message";
    message.setAttribute("role", "status");
    message.setAttribute("aria-live", "polite");
    form.appendChild(message);

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Validación nativa (required, type=email, maxlength, checkbox).
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = document.getElementById("name").value.trim();
      var firstName = name ? name.split(/\s+/)[0] : "";

      message.textContent =
        "Gracias" + (firstName ? ", " + firstName : "") +
        ". Esto es un formulario de demostración: tu solicitud todavía no se ha enviado. " +
        "El envío real se activará cuando estén configurados el correo y la política de privacidad.";
      message.classList.add("visible");

      form.reset();
    });

    // Si la persona vuelve a escribir, ocultar el aviso anterior.
    form.addEventListener("input", function () {
      message.classList.remove("visible");
    });
  }
})();

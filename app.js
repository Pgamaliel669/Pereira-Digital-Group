"use strict";

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.classList.remove("active");
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  document.body.classList.remove("menu-open");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("menu-open", isOpen);
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (mainNav.classList.contains("open") &&
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)) closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) closeMenu();
  }, { passive: true });
}

// Año automático
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Animaciones de entrada al desplazarse
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}

// Barra de progreso de lectura
const progressBar = document.getElementById("scrollProgress");

function updateScrollProgress() {
  if (!progressBar) return;

  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  progressBar.style.width = `${Math.min(progress, 100)}%`;
}


let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateScrollProgress();
    const header = document.querySelector(".header");
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    scrollTicking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
updateScrollProgress();
onScroll();

// Formulario: prepara un correo para que el usuario lo envíe
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `Nueva consulta web de ${name}`
    );

    const body = encodeURIComponent(
      `Hola PEREIRA DIGITAL:\n\n` +
      `Nombre: ${name}\n` +
      `Correo: ${email}\n` +
      `Servicio: ${service}\n\n` +
      `Proyecto:\n${message}\n\n` +
      `Enviado desde la web de PEREIRA DIGITAL.`
    );

    const mailto =
      `mailto:pgamaliel669@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailto;
  });
}

// PEREIRA DIGITAL 2.0 — tilt 3D hero (solo ratón, sin movimiento reducido)
(function(){
  const art=document.querySelector("[data-tilt]");
  if(!art) return;
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if(!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
  const hero=art.closest(".hero");
  hero.addEventListener("pointermove",e=>{
    const r=hero.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    art.style.transform=`rotateY(${x*10}deg) rotateX(${-y*8}deg)`;
  });
  hero.addEventListener("pointerleave",()=>{art.style.transform="";});
})();

// ============================================
// SCROLL SUAVE PARA NAVEGACIÓN
// ============================================

// Selecciona todos los enlaces de navegación
const navLinks = document.querySelectorAll(".nav-link")

// Agrega evento de clic a cada enlace
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault() // Previene el comportamiento por defecto

    // Obtiene el destino del enlace
    const targetId = this.getAttribute("href")
    const targetSection = document.querySelector(targetId)

    // Hace scroll suave hacia la sección
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// También aplica scroll suave al botón del hero
const heroButton = document.querySelector(".hero-button")
if (heroButton) {
  heroButton.addEventListener("click", function (e) {
    e.preventDefault()
    const targetId = this.getAttribute("href")
    const targetSection = document.querySelector(targetId)

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
}

// ============================================
// BOTÓN VOLVER ARRIBA
// ============================================

// Selecciona el botón de scroll hacia arriba
const scrollTopBtn = document.getElementById("scrollTopBtn")

// Muestra u oculta el botón según el scroll
window.addEventListener("scroll", () => {
  // Si el usuario ha hecho scroll más de 300px, muestra el botón
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("visible")
  } else {
    scrollTopBtn.classList.remove("visible")
  }
})

// Al hacer clic, vuelve arriba suavemente
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// ============================================
// ANIMACIÓN FADE-IN AL HACER SCROLL
// ============================================

// Selecciona todos los elementos con la clase fade-in-up
const fadeElements = document.querySelectorAll(".fade-in-up")

// Función que verifica si un elemento está visible en la pantalla
function checkVisibility() {
  fadeElements.forEach((element) => {
    // Obtiene la posición del elemento
    const elementTop = element.getBoundingClientRect().top
    const elementBottom = element.getBoundingClientRect().bottom

    // Verifica si está visible en el viewport
    const isVisible = elementTop < window.innerHeight && elementBottom > 0

    // Si es visible, agrega la clase 'visible'
    if (isVisible) {
      element.classList.add("visible")
    }
  })
}

// Ejecuta la función al cargar la página
checkVisibility()

// Ejecuta la función cada vez que el usuario hace scroll
window.addEventListener("scroll", checkVisibility)

// ============================================
// EFECTO DE SOMBRA EN NAVEGACIÓN AL HACER SCROLL
// ============================================

const navbar = document.querySelector(".navbar")

window.addEventListener("scroll", () => {
  // Si el usuario ha hecho scroll, agrega más sombra a la navegación
  if (window.pageYOffset > 50) {
    navbar.style.boxShadow = "0 6px 12px rgba(0, 0, 0, 0.15)"
  } else {
    navbar.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
  }
})

// ============================================
// MENSAJE DE BIENVENIDA EN CONSOLA
// ============================================

console.log("%c🔍 Auditoría Ética de TikTok", "color: #2563eb; font-size: 20px; font-weight: bold;")
console.log("%cSyn-Etica Consultores", "color: #7c3aed; font-size: 14px;")
console.log("Sitio web desarrollado con HTML, CSS y JavaScript puro.")

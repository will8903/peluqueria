document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelectorAll('#mainNav a');

  if (!navToggle || !mainNav || !hamburger) return; // seguridad

  // Inicializa aria-expanded si no existe
  if (!navToggle.hasAttribute('aria-expanded')) navToggle.setAttribute('aria-expanded', 'false');

  // Función para abrir/cerrar
  function toggleNav() {
    const isOpen = mainNav.classList.toggle('nav-open'); // añade/quita clase
    hamburger.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    // Si se abre, bloqueamos scroll de fondo (opcional)
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  // Click en hamburguesa
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleNav();
  });

  // Cerrar si se hace click en un enlace del nav
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // permite el comportamiento del enlace (scroll), luego cierra
      // cerrar inmediatamente:
      if (mainNav.classList.contains('nav-open')) {
        mainNav.classList.remove('nav-open');
        hamburger.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = ''; // reactivar scroll
      }
    });
  });

  // Cerrar si el usuario hace click fuera del menú (en la página)
  document.addEventListener('click', (e) => {
    if (!mainNav.contains(e.target) && !navToggle.contains(e.target) && mainNav.classList.contains('nav-open')) {
      mainNav.classList.remove('nav-open');
      hamburger.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Cerrar con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav.classList.contains('nav-open')) {
      mainNav.classList.remove('nav-open');
      hamburger.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
});

 // ===== GALERÍA / CARRUSEL =====
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const nextButton = document.querySelector(".carousel-btn.next");
  const prevButton = document.querySelector(".carousel-btn.prev");
  const dotsNav = document.querySelector("#carouselDots");

  let currentIndex = 0;
  const slideCount = slides.length;

  // Crear los puntos
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (index === 0) dot.classList.add("active");
    dotsNav.appendChild(dot);
  });

  const dots = Array.from(dotsNav.children);

  // Actualizar carrusel
  function updateCarousel(index) {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active"));
    dots[index].classList.add("active");
  }

  // Botones
  nextButton.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slideCount;
    updateCarousel(currentIndex);
    resetAutoPlay();
  });

  prevButton.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slideCount) % slideCount;
    updateCarousel(currentIndex);
    resetAutoPlay();
  });

  // Dots
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateCarousel(currentIndex);
      resetAutoPlay();
    });
  });

  // AutoPlay cada 4 segundos
  let autoPlay = setInterval(() => {
    currentIndex = (currentIndex + 1) % slideCount;
    updateCarousel(currentIndex);
  }, 4000);

  // Reiniciar autoplay al interactuar
  function resetAutoPlay() {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => {
      currentIndex = (currentIndex + 1) % slideCount;
      updateCarousel(currentIndex);
    }, 4000);
  }
});

// === Mensaje de confirmación del formulario ===
const form = document.getElementById("bookingForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Validación simple
  if (form.checkValidity()) {
    msg.textContent = "✅ ¡Tu cita ha sido confirmada! Te contactaremos pronto.";
    msg.style.color = "#e75480";
    form.reset();
  } else {
    msg.textContent = "⚠️ Por favor, completa todos los campos correctamente.";
    msg.style.color = "red";
  }
});


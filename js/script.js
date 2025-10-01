document.addEventListener("DOMContentLoaded", () => {
  console.log("Página cargada correctamente 🚀");

  // --- Modal de inicio de sesión ---
  const loginBtn = document.querySelector("nav .btn"); 
  const modal = document.getElementById("loginModal");
  const closeModal = document.querySelector(".close");

  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.style.display = "flex";
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  const loginForm = document.getElementById("loginForm");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "admin@deleytte.com" && password === "12345") {
      alert("¡Bienvenido a Deleytte! 🧀");
      modal.style.display = "none";
    } else {
      alert("Credenciales incorrectas ❌");
    }
  });

  // --- Carrusel ---
  const track = document.querySelector('.carousel-track');
  if (track) {
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-btn.next');
    const prevButton = document.querySelector('.carousel-btn.prev');
    let currentIndex = 0;

    function updateSlide(position) {
      track.style.transform = `translateX(-${position * 100}%)`;
    }

    nextButton.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlide(currentIndex);
    });

    prevButton.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateSlide(currentIndex);
    });

    // Carrusel automático cada 5 segundos
    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateSlide(currentIndex);
    }, 5000);
  }
});

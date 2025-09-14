// Simple mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Header becomes solid on scroll
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ----- FIX FOR THE BACKGROUND PICTURES -----
// This makes the hero images change every 5 seconds
const slides = document.querySelectorAll('.hero-slideshow img');
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

// Start the slideshow if there are slides
if (slides.length > 0) {
  setInterval(nextSlide, 5000);
}
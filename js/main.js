// STRUBER PaintTech – gemeinsames Skript für alle Seiten
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');

// Navigation: ab 40 px Scrollen weißer Balken
function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Diashow im Header (nur wenn mehrere .hero-slide vorhanden sind)
const slides = document.querySelectorAll('.hero-slide');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (slides.length > 1 && !reduce) {
  let current = 0;
  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 7000);
}

// Burger-Menü
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
});

document.querySelectorAll('#menu a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  })
);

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
    const old = slides[current];
    old.classList.remove('active');
    old.classList.add('prev');            // Zoom läuft beim Ausblenden weiter
    setTimeout(() => old.classList.remove('prev'), 1800);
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

// Video: YouTube erst nach Klick laden (youtube-nocookie)
const videoFrame = document.getElementById('video-frame');
if (videoFrame) {
  videoFrame.querySelector('.video-play').addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoFrame.dataset.video + '?autoplay=1&rel=0';
    iframe.title = 'PaintGo Erklärvideo';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    videoFrame.replaceChildren(iframe);
  });
}

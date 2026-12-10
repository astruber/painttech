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

// News-Karussell (Daten aus js/news.js): Startseite = alle News, Artikelseiten = alle News, der geöffnete Beitrag ist markiert
const newsList = document.getElementById('news-list');
const base = newsList ? (newsList.dataset.base || '') : '';
const current = newsList ? (newsList.dataset.current || '') : '';
const items = typeof NEWS !== 'undefined' ? NEWS : [];
if (newsList && items.length) {
  const IG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.1 1.4C1.3 2.6.9 3.3.6 4.1.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.1.6 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.1-.3 2.9-.6.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.1-.6-2.9-.3-.8-.7-1.5-1.4-2.1C21.4 1.3 20.7.9 19.9.6 19.1.3 18.2.1 16.9.1 15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z"/></svg>';
  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };

  [...items]
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .forEach(n => {
      const a = el('a', 'news-card');
      a.href = n.typ === 'artikel' ? base + n.link : n.link;
      if (n.typ !== 'artikel') { a.target = '_blank'; a.rel = 'noopener'; }

      const imgBox = el('div', 'news-img');
      const img = document.createElement('img');
      img.src = base + n.bild; img.alt = n.bildAlt || ''; img.loading = 'lazy';
      imgBox.appendChild(img);

      const body = el('div', 'news-body');
      body.appendChild(el('span', 'news-meta', fmt(n.datum)));
      body.appendChild(el('h3', '', n.titel));
      body.appendChild(el('p', '', n.text));

      const more = el('span', 'news-more');
      if (current && n.link === current) a.classList.add('is-current');
      if (n.typ === 'instagram') {
        more.innerHTML = IG_ICON;
        more.appendChild(document.createTextNode('Auf Instagram ansehen'));
      } else if (current && n.link === current) {
        more.textContent = 'Aktueller Beitrag';
      } else {
        more.textContent = 'Zum Beitrag';
        more.classList.add('arrow');
      }
      body.appendChild(more);

      a.append(imgBox, body);
      newsList.appendChild(a);
    });

  // Pfeile nur, wenn mehr Karten da sind als sichtbar
  const prev = document.querySelector('.news-prev');
  const next = document.querySelector('.news-next');
  const arrows = document.querySelector('.news-arrows');
  const updateArrows = () => {
    const overflow = newsList.scrollWidth > newsList.clientWidth + 2;
    arrows.hidden = !overflow;
    prev.disabled = newsList.scrollLeft <= 2;
    next.disabled = newsList.scrollLeft + newsList.clientWidth >= newsList.scrollWidth - 2;
  };
  prev.addEventListener('click', () => newsList.scrollBy({ left: -newsList.clientWidth, behavior: 'smooth' }));
  next.addEventListener('click', () => newsList.scrollBy({ left: newsList.clientWidth, behavior: 'smooth' }));
  newsList.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  window.addEventListener('load', updateArrows);
  updateArrows();
} else if (newsList) {
  newsList.closest('section').hidden = true;
}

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

// Verstecktes Corporate-Design-Manual: 3x schnell auf das © im Footer klicken, dann PIN eingeben.
// (Nur Sichtschutz. PIN ändern mit cd/pin_setzen.py)
(function () {
  const H = "1k2l5nvyaq5";
  const base = document.currentScript ? new URL('../cd/', document.currentScript.src).href : 'cd/';
  const h = s => { let a = 3735928559, b = 1103547991; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const el = document.querySelector('.footer-bottom span');
  if (!el) return;
  let n = 0, timer;
  el.addEventListener('click', () => {
    n++; clearTimeout(timer); timer = setTimeout(() => n = 0, 900);
    if (n < 3) return;
    n = 0;
    const p = prompt('PIN:');
    if (p !== null && h(p) === H) {
      try { sessionStorage.setItem('spt-cd', H); } catch (e) {}
      location.href = base;
    }
  });
})();

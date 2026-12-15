'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // Año del pie de página
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menú móvil
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  const setMenu = open => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Imágenes que aún no se han añadido a /images: aviso claro en lugar de icono roto
  const showMissing = img => {
    const note = document.createElement('div');
    note.className = 'missing';
    note.textContent = 'Añade esta foto en images/' + img.getAttribute('src').split('/').pop();
    img.replaceWith(note);
  };
  document.querySelectorAll('.gallery img, .hero-img img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) showMissing(img);
    else img.addEventListener('error', () => showMissing(img), { once: true });
  });
});

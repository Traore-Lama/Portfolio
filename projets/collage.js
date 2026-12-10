// Clic sur une capture : l'affiche en grand. Clic ou Échap : ferme.
const lightbox = document.getElementById('lightbox');
const grande = lightbox.querySelector('img');

document.querySelectorAll('.collage-item img').forEach(img => {
  img.addEventListener('click', () => {
    if (img.parentNode.classList.contains('collage-item--vide')) return;
    grande.src = img.src;
    grande.alt = img.alt;
    lightbox.hidden = false;
  });
});

function fermer() { lightbox.hidden = true; }
lightbox.addEventListener('click', fermer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });

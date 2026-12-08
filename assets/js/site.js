// Menu mobile, ano do rodapé, vídeo do YouTube sob demanda e setas do carrossel de depoimentos.

const menuButton = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menuButton.textContent = open ? '×' : '☰';
};
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

document.getElementById('year').textContent = new Date().getFullYear();

// YouTube: mostra só a capa; o player (e os cookies do YouTube) carregam apenas quando a pessoa clica.
document.querySelectorAll('.video[data-youtube]').forEach(box => {
  const button = box.querySelector('button');
  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${box.dataset.youtube}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = button.getAttribute('aria-label') || 'Vídeo';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(iframe);
  }, { once: true });
});

// Carrossel de depoimentos (no celular): setas anterior/próximo.
const track = document.querySelector('.track');
if (track) {
  const step = () => (track.querySelector('.testimonial')?.offsetWidth || 300) + 14;
  document.querySelector('.track-prev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  document.querySelector('.track-next')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

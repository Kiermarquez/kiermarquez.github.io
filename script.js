/* ===== Mobile menu ===== */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* ===== Light / dark mode (remembers your choice) ===== */
const root = document.documentElement;
try { const saved = localStorage.getItem('theme'); if (saved) root.dataset.theme = saved; } catch (e) {}
document.getElementById('themeBtn').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ===== Fade-in on scroll ===== */
root.classList.add('js');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ===== Footer year ===== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ===== Flip cards: tap to flip on touch screens (mouse uses hover) ===== */
const noHover = window.matchMedia('(hover: none)');
document.querySelectorAll('.flip').forEach(card => {
  card.addEventListener('click', e => {
    if (noHover.matches && !e.target.closest('a')) card.classList.toggle('is-flipped');
  });
});

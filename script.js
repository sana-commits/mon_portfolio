const menuBtn = document.querySelector('#menu-btn');
const themeBtn = document.querySelector('#theme-btn');
const nav = document.querySelector('nav');
const header = document.querySelector('header');

// Menu mobile (seulement sur la page d'accueil)
if (menuBtn) {
  menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.addEventListener('click', () => nav.classList.remove('open'));
}

// Mode sombre, mémorisé
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}
themeBtn.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// Ombre sous le menu au défilement
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 100);
});

// Une page à la fois : l'adresse (#experiences, #projet-soc...) choisit laquelle.
const pages = [...document.querySelectorAll('.page')];
const tabs = document.querySelectorAll('.top nav a, .side a');
const siteTitle = document.title;
let first = true;

function show() {
  const id = location.hash.slice(1);
  const page = pages.find(p => p.id === id) || pages[0];
  const tab = page.dataset.tab || page.id;
  pages.forEach(p => p.classList.toggle('active', p === page));
  tabs.forEach(a => a.getAttribute('href') === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = page.dataset.title ? page.dataset.title + ' | Diae Darraz' : siteTitle;
  scrollTo(0, 0);
  if (!first) page.focus({ preventScroll: true });
  first = false;
}
addEventListener('hashchange', show);
show();

const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme !== 'light';
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 8), { passive: true });

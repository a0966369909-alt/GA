const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.filter;
  works.forEach(work => { work.hidden = category !== 'all' && work.dataset.category !== category; });
}));

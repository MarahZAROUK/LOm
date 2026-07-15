const burgerBtn = document.getElementById('burgerBtn');
const mobileNav = document.getElementById('mobileNav');

burgerBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  burgerBtn.classList.toggle('active');
  burgerBtn.setAttribute('aria-expanded', isOpen);
});


mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    burgerBtn.classList.remove('active');
    burgerBtn.setAttribute('aria-expanded', 'false');
  });
});
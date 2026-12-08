const progress = document.getElementById('progress');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

function updateProgress(){
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', nav.classList.contains('open'));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Reveal animations: content enters as the reader reaches each section.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Active section indicator in the guide index.
const sections = [...document.querySelectorAll('.section-block')];
const indexLinks = [...document.querySelectorAll('.index-link')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    indexLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-25% 0px -60% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Subtle pointer light on desktop.
const glow = document.querySelector('.cursor-glow');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = event.clientX + 'px';
    glow.style.top = event.clientY + 'px';
  }, { passive: true });
} else {
  glow.style.display = 'none';
}

// Stagger cards for a more deliberate entrance.
document.querySelectorAll('.stats-grid, .keeper-grid, .turn-grid, .injury-grid').forEach(group => {
  [...group.children].forEach((item, index) => item.style.transitionDelay = (index % 3) * 90 + 'ms');
});

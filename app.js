// Aparición al hacer scroll + año del pie + sección activa en el dock.
document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

const targets = document.querySelectorAll('.case, .plate, .steps li, .services li');
targets.forEach((el) => el.classList.add('reveal'));

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px' }
  );
  targets.forEach((el) => io.observe(el));
} else {
  targets.forEach((el) => el.classList.add('in'));
}

// Dock: marca la sección visible
const links = [...document.querySelectorAll('.dock a')];
const secciones = links
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && secciones.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-on', a.getAttribute('href') === '#' + entry.target.id));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  secciones.forEach((s) => spy.observe(s));
}

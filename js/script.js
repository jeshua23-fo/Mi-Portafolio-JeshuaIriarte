/* ----------------------------------------------------------------
   DATOS PROPIOS DE LENGUAJES / TECNOLOGÍAS
   Edita este array para cambiar los lenguajes y porcentajes
   que se muestran en los círculos de habilidades.
---------------------------------------------------------------- */
const skills = [
  { name: "JAVASCRIPT", pct: 40, color: "#b98cf2" },
  { name: "HTML5",      pct: 80, color: "#5fe0e6" },
  { name: "CSS",        pct: 80, color: "#ef7fc9" },
  { name: "PYTHON",     pct: 30, color: "#b98cf2" },
  { name: "IA",         pct: 60, color: "#5fe0e6" },
  { name: "SQL",        pct: 30, color: "#ef7fc9" },
];

/* ---------- Render de los círculos de habilidades ---------- */
const grid = document.getElementById('skillsGrid');
const R = 34, C = 2 * Math.PI * R;

skills.forEach(s => {
  const offset = C - (s.pct / 100) * C;
  const item = document.createElement('div');
  item.innerHTML = `
    <div class="skill-circle">
      <svg viewBox="0 0 84 84" width="84" height="84">
        <circle class="track" cx="42" cy="42" r="${R}"></circle>
        <circle class="prog" cx="42" cy="42" r="${R}"
          stroke="${s.color}"
          stroke-dasharray="${C}"
          stroke-dashoffset="${C}"
          data-final="${offset}"></circle>
      </svg>
      <div class="pct">${s.pct}%</div>
    </div>
    <div class="skill-name">${s.name}</div>
  `;
  grid.appendChild(item);
});

/* ---------- Menú móvil (hamburguesa) ---------- */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('active', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ---------- Header con sombra al hacer scroll ---------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ---------- Cursor glow ambiental (solo puntero fino) ---------- */
const glow = document.getElementById('cursorGlow');
if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    glow.style.opacity = '1';
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
  window.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
}

/* ---------- Animaciones al hacer scroll (reveal + círculos + contador) ---------- */
const revealEls = document.querySelectorAll('.reveal');
const skillsPanel = document.querySelector('.skills-panel');
const counterEl = document.querySelector('.exp-badge .num');
let skillsAnimated = false;
let counterAnimated = false;

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');

      if (entry.target === skillsPanel && !skillsAnimated) {
        skillsAnimated = true;
        document.querySelectorAll('.prog').forEach(c => {
          c.style.strokeDashoffset = c.dataset.final;
        });
      }
    }
  });
}, { threshold: 0.2 });

revealEls.forEach(el => io.observe(el));
if (skillsPanel) io.observe(skillsPanel);

/* ---------- Contador animado de años de experiencia ---------- */
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !counterAnimated && counterEl) {
      counterAnimated = true;
      const target = parseInt(counterEl.dataset.count, 10);
      let current = 0;
      const step = () => {
        current += 1;
        counterEl.textContent = current + (current >= target ? '+' : '');
        if (current < target) requestAnimationFrame(() => setTimeout(step, 90));
      };
      step();
    }
  });
}, { threshold: 0.5 });
if (counterEl) counterIO.observe(counterEl.closest('.exp-badge'));

/* ---------- Efecto de máquina de escribir en el titular ---------- */
const tw = document.getElementById('typewrite');
if (tw) {
  const fullText = tw.textContent;
  tw.textContent = '';
  let i = 0;
  const type = () => {
    if (i <= fullText.length) {
      tw.textContent = fullText.slice(0, i);
      i++;
      setTimeout(type, 90);
    } else {
      tw.classList.add('done');
    }
  };
  setTimeout(type, 300);
}

/* ---------- Formulario de contacto se maneja en contact-api.js ---------- */

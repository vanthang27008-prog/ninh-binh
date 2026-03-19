/* ════════════════════════════════════════
   main.js — Ninh Bình Tourism Website
════════════════════════════════════════ */


/* ────────────────────────────────────────
   1. NAV: ĐỔ BÓNG + ẨN TOPBAR KHI CUỘN
──────────────────────────────────────── */
const nav = document.getElementById('main-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled'); // CSS sẽ đẩy nav lên top:0 và ẩn topbar
  } else {
    nav.classList.remove('scrolled');
  }
});


/* ────────────────────────────────────────
   2. NAV: HAMBURGER MENU (MOBILE)
──────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


/* ────────────────────────────────────────
   3. SCROLL-TO-TOP BUTTON
──────────────────────────────────────── */
const scrollBtn = document.createElement('button');
scrollBtn.innerHTML    = '↑';
scrollBtn.title        = 'Lên đầu trang';
scrollBtn.style.cssText = `
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 42px;
  height: 42px;
  border-radius: 8px;
  background: linear-gradient(135deg, #2d8653, #1a7a8a);
  color: white;
  border: none;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(45,134,83,0.4);
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.3s, transform 0.3s;
  z-index: 99;
`;
document.body.appendChild(scrollBtn);

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollBtn.style.opacity   = '1';
    scrollBtn.style.transform = 'translateY(0)';
  } else {
    scrollBtn.style.opacity   = '0';
    scrollBtn.style.transform = 'translateY(12px)';
  }
});
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ────────────────────────────────────────
   4. FADE-IN KHI SCROLL
──────────────────────────────────────── */
const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
  .fade-in {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(fadeStyle);

const fadeTargets = [
  '.attract-card', '.food-card', '.tl-item',
  '.gal-item', '.contact-card', '.section-head',
  '.histo-img-group', '.histo-right',
];
fadeTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${i * 0.08}s`;
  });
});

const observer = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));


/* ────────────────────────────────────────
   5. ACTIVE LINK KHI SCROLL ĐẾN SECTION
──────────────────────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('#nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  }),
  { rootMargin: '-30% 0px -60% 0px' }
);
sections.forEach(s => sectionObserver.observe(s));
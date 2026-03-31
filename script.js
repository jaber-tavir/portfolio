'use strict';

/* ── Navbar ─────────────────────────────────────────────── */
function initNavbar() {
  const nav       = document.getElementById('nav');
  const navList   = document.getElementById('navList');
  const burger    = document.getElementById('hamburger');
  const navLinks  = document.querySelectorAll('.nav__a');
  const sections  = document.querySelectorAll('section[id]');

  // Scroll → add .scroll class for glass effect
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scroll', window.scrollY > 24);
    highlightActive();
  }, { passive: true });

  // Mobile menu toggle
  burger.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  // Close menu on link click
  navList.addEventListener('click', e => {
    if (e.target.closest('.nav__a')) {
      navList.classList.remove('open');
      burger.classList.remove('open');
    }
  });

  // Highlight active section link
  function highlightActive() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 90) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('on', a.getAttribute('href') === '#' + current);
    });
  }

  highlightActive();
}

/* ── Typewriter ─────────────────────────────────────────── */
function initTypewriter() {
  const el = document.getElementById('tw');
  if (!el) return;

  const words = [
    'Full-Stack Developer',
    'Cloud Architect',
    'Open-Source Contributor',
    'Python Expert',
    'React Specialist',
    'API Designer',
    'DevOps Engineer',
    'Mobile Developer',
  ];

  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);

    if (!deleting && ci === word.length + 1) {
      deleting = true;
      setTimeout(type, 1400);
    } else if (deleting && ci === 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
      setTimeout(type, 320);
    } else {
      setTimeout(type, deleting ? 55 : 90);
    }
  }
  type();
}

/* ── Scroll animations ──────────────────────────────────── */
function initScrollAnimate() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.aosDelay || 0, 10);
        setTimeout(() => e.target.classList.add('show'), delay);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
}

/* ── Skills tabs ────────────────────────────────────────── */
function initSkillsTabs() {
  const tabs   = document.querySelectorAll('.stab');
  const panels = document.querySelectorAll('.spanel');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('on'));
      panels.forEach(p => p.classList.remove('on'));

      tab.classList.add('on');
      const panel = document.getElementById(target);
      if (panel) {
        panel.classList.add('on');
        // animate bars in newly active panel
        animateBarsIn(panel);
      }
    });
  });
}

/* ── Skill bars ─────────────────────────────────────────── */
function animateBarsIn(container) {
  container.querySelectorAll('.sk-fill[data-p]').forEach(bar => {
    bar.style.width = '0';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = bar.dataset.p + '%';
      });
    });
  });
}

function initSkillBars() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateBarsIn(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  // Only observe the active panel initially
  const active = document.querySelector('.spanel.on');
  if (active) io.observe(active);
}

/* ── Counters ───────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('.count[data-n]');
  if (!counters.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseInt(el.dataset.n, 10);
      const dur = 1600;
      const step = dur / end;
      let cur = 0;
      const t = setInterval(() => {
        cur++;
        el.textContent = cur;
        if (cur >= end) clearInterval(t);
      }, step);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach(c => io.observe(c));
}

/* ── Contact form ───────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const btn  = form.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;

    // Basic validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.borderColor = '#ef4444';
        valid = false;
      } else {
        inp.style.borderColor = '';
      }
    });

    if (!valid) return;

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = orig;
        btn.disabled = false;
        btn.style.background = '';
      }, 3500);
    }, 1400);
  });

  // Remove red border on input
  form.querySelectorAll('input, textarea').forEach(inp => {
    inp.addEventListener('input', () => { inp.style.borderColor = ''; });
  });
}

/* ── Smooth scroll ──────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ── Boot ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initTypewriter();
  initScrollAnimate();
  initSkillsTabs();
  initSkillBars();
  initCounters();
  initContactForm();
  initSmoothScroll();
});

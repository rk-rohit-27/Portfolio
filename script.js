const root = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-v2-theme');
root.dataset.theme = savedTheme || 'dark';

function toggleTheme() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('portfolio-v2-theme', next);
  showToast(`Switched to ${next} mode`);
}

document.querySelector('.theme-toggle')?.addEventListener('click', toggleTheme);

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Toast helper
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg, isError = false) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.toggle('error', isError);
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// Google Apps Script Contact Form (paste your deployed Web App URL below)
const APPS_SCRIPT_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (APPS_SCRIPT_URL.includes('PASTE_YOUR_')) {
    showToast('Add your Google Apps Script URL in script.js first.', true);
    return;
  }

  const formData = new FormData(contactForm);
  if (formData.get('_honey')) return;

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalHTML = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  const body = new URLSearchParams({
    name: formData.get('name') || '',
    email: formData.get('email') || '',
    message: formData.get('message') || ''
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      body,
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      contactForm.reset();
      showToast('Message sent successfully!');
    } else {
      showToast('Message could not be sent. Please try again.', true);
    }
  } catch (err) {
    showToast(err.name === 'AbortError' ? 'Request timed out. Please try again.' : 'Network error. Message not sent.', true);
  } finally {
    clearTimeout(timeoutId);
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHTML;
  }
});

// Copy email
document.getElementById('copyEmailHero')?.addEventListener('click', () => {
  navigator.clipboard?.writeText('rk27rohit@gmail.com');
  showToast('Copied rk27rohit@gmail.com');
});

// Top scroll progress bar
const progressEl = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  if (!progressEl) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressEl.style.width = `${pct}%`;
}, { passive: true });

// Cursor aura & card spotlight
const auraEl = document.getElementById('cursorAura');
if (window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('mousemove', (e) => {
    if (auraEl) {
      auraEl.style.left = `${e.clientX}px`;
      auraEl.style.top = `${e.clientY}px`;
    }
  }, { passive: true });
}

document.querySelectorAll('.spotlight-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// Subtle magnetic buttons
document.querySelectorAll('.magnetic').forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.14;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// Interactive Hero Terminal
const termBody = document.getElementById('termBody');
const termCommands = {
  whoami: {
    cmd: 'cat rohit.json',
    lines: [
      '<span>role</span>: "Full-Stack Web Developer (3+ yrs)"',
      '<span>current</span>: "Full Stack Developer @ Rodiex"',
      '<span>location</span>: "Jammu, India · Open to full-time"'
    ]
  },
  stack: {
    cmd: 'ls ./skills --core',
    lines: [
      '<span>frontend</span>: React, Next.js, TypeScript, Tailwind, GSAP',
      '<span>backend</span>: PHP, Laravel, Node.js, Express, MySQL, MongoDB',
      '<span>cms</span>: WordPress, WooCommerce, WPGraphQL, REST API'
    ]
  },
  impact: {
    cmd: 'git log --stat --highlights',
    lines: [
      '<span>MixCertificate</span>: Bulk generation ~20m -> 2-3m',
      '<span>GizmodoTech</span>: Lighthouse Perf 72 -> 92 | SEO 69 -> 100',
      '<span>Portals</span>: RBAC, OPD billing & custom e-commerce'
    ]
  },
  ai: {
    cmd: 'cat ai-seo.config.ts',
    lines: [
      '<span>automation</span>: OpenAI API, n8n workflows, AI Agents',
      '<span>bots</span>: Telegram Bots & Social Graph APIs',
      '<span>search</span>: Technical SEO, AEO, AIO & GEO'
    ]
  }
};

function renderTerminal(key) {
  if (!termBody || !termCommands[key]) return;
  const { cmd, lines } = termCommands[key];
  termBody.innerHTML = `
    <div class="term-cmd"><b>$</b> ${cmd}</div>
    <div class="term-out">${lines.join('<br>')}<span class="term-cursor"></span></div>
  `;
  if (window.gsap) {
    gsap.fromTo(termBody.querySelector('.term-out'), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
  }
}

document.querySelectorAll('.term-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.term-tab').forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderTerminal(tab.dataset.cmd);
  });
});
renderTerminal('whoami');

// Interactive Git/Deployment Changelog Accordion
document.querySelectorAll('.git-summary').forEach((btn) => {
  btn.addEventListener('click', () => {
    const row = btn.closest('.git-row');
    const isOpen = row.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
});

// Interactive Project Filter
document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const items = document.querySelectorAll('[data-category]');
    items.forEach((item) => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('is-filtered-out', !show);
      if (show && window.gsap) {
        gsap.fromTo(item, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
      }
    });
  });
});

// Scroll-based reveal animations (IntersectionObserver - reliable with zero CDN dependency)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.section-head, .sub-head, .git-log, .case-card, .project-card, .bento-card, .contact-box');

if (!reduceMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((el, idx) => {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = `${(idx % 3) * 70}ms`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((el) => observer.observe(el));
}

// Hero GSAP word-by-word reveal
if (!reduceMotion && window.gsap) {
  const heroH1 = document.querySelector('.hero h1');
  if (heroH1) {
    const nodes = Array.from(heroH1.childNodes);
    heroH1.innerHTML = '';
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            heroH1.append(document.createTextNode(part));
          } else {
            const mask = document.createElement('span');
            mask.className = 'word-mask';
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.textContent = part;
            mask.append(inner);
            heroH1.append(mask);
          }
        });
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const mask = document.createElement('span');
        mask.className = 'word-mask';
        const clone = node.cloneNode(true);
        clone.classList.add('word-inner');
        mask.append(clone);
        heroH1.append(mask);
      }
    });

    gsap.from('.hero h1 .word-inner', {
      yPercent: 115,
      opacity: 0,
      stagger: 0.08,
      duration: 0.7,
      ease: 'power3.out'
    });
  }

  gsap.from('.hero-copy .status-pill, .hero-copy .intro, .hero-actions, .hero-metrics > div, .hero-card', {
    y: 18,
    opacity: 0,
    stagger: 0.07,
    duration: 0.55,
    delay: 0.15,
    ease: 'power2.out'
  });
}

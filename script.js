const root = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) root.dataset.theme = savedTheme;
const toggle = document.querySelector('.theme-toggle');
toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('portfolio-theme', next);
});
document.getElementById('year').textContent = new Date().getFullYear();

const localCaseStudies = {
  'case-study-mixcertificate.html': 'case-study-mixcertificate.html',
  'case-study-gizmodotech.html': 'case-study-gizmodotech.html'
};
document.querySelectorAll('a[href*="portfolio.gizmodotech.com/case-study-"]').forEach((link) => {
  const fileName = link.href.split('/').pop();
  if (localCaseStudies[fileName]) link.href = localCaseStudies[fileName];
});

const studyPages = {
  BelovedText: 'case-study-belovedtext.html',
  'Hospital Management System': 'case-study-hospital-management.html',
  'Online Store': 'case-study-ecommerce.html'
};
document.querySelectorAll('.project').forEach((project) => {
  const title = project.querySelector('h3')?.textContent.trim();
  const page = studyPages[title];
  if (!page) return;
  const link = document.createElement('a');
  link.className = 'text-link';
  link.href = page;
  link.textContent = 'View case study ↗';
  project.querySelector('div:last-child')?.append(link);
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero-copy > *, .portrait-wrap', { y: 28, opacity: 0, stagger: .1, duration: .85, ease: 'power3.out' });
  gsap.to('.orbit-one', { rotation: 360, duration: 24, repeat: -1, ease: 'none' });
  gsap.to('.orbit-two', { rotation: -360, duration: 34, repeat: -1, ease: 'none' });
  gsap.to('.ticker > div', { xPercent: -25, duration: 20, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.utils.toArray('.case-card, .project, .principles article, .skills-grid article, form').forEach((item) => {
    gsap.from(item, { y: 34, opacity: 0, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } });
  });
}

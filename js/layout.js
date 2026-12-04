import { navigation, services, contactConfig } from './data.js';
import { initParticleTexts } from './particle-text.js';

function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path === '' ? 'index.html' : path;
}

export function mountHeader() {
  const host = document.getElementById('site-header');
  if (!host) return;
  const current = getCurrentPage();

  const desktopLinks = navigation
    .filter(([, href]) => href !== 'discuss-project.html')
    .map(([label, href]) => {
      const isActive = current === href || (current === '' && href === 'index.html');
      return `<a href="${href}" class="${isActive ? 'active' : ''}">${label}</a>`;
    })
    .join('');

  const mobileLinks = navigation
    .map(([label, href], i) => `
      <a href="${href}" class="m-link">
        <span><span class="m-num">0${i + 1}</span>${label}</span>
        <span aria-hidden="true">↗</span>
      </a>
    `)
    .join('');

  host.innerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <header class="nav" id="navbar">
      <div class="wrap">
        <a href="index.html" class="brand" aria-label="beel Home">
          <img src="/beel-logo.png" alt="beel" class="brand-logo" />
        </a>

        <nav class="links" aria-label="Main navigation">
          ${desktopLinks}
        </nav>

        <div class="nav-actions">
          <a href="discuss-project.html" class="pill pill-navy nav-cta">
            <span>Discuss Project</span>
            <span class="ar" aria-hidden="true">→</span>
          </a>
          <button type="button" class="burger" id="menu-trigger" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-menu">
            <i></i><i></i>
          </button>
        </div>
      </div>
    </header>

    <div class="mmenu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
      <nav aria-label="Mobile navigation">
        ${mobileLinks}
      </nav>
      <div class="m-cta">
        <a href="discuss-project.html" class="pill pill-cream">
          <span>Start Project Discussion</span>
          <span class="ar" aria-hidden="true">→</span>
        </a>
        <p>We build software for the future.<br>Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise</p>
      </div>
    </div>
  `;

  const trigger = document.getElementById('menu-trigger');
  const mmenu = document.getElementById('mobile-menu');
  const navbar = document.getElementById('navbar');

  const toggleMenu = (force) => {
    const open = typeof force === 'boolean' ? force : !document.body.classList.contains('m-open');
    document.body.classList.toggle('m-open', open);
    trigger?.setAttribute('aria-expanded', String(open));
  };

  trigger?.addEventListener('click', () => toggleMenu());
  mmenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('m-open')) {
      toggleMenu(false);
      trigger?.focus();
    }
  });

  // Auto-adapt navbar color when scrolling over navy sections
  const updateNavTheme = () => {
    if (!navbar) return;
    const navySections = document.querySelectorAll('[data-bg="navy"]');
    const navMid = 42;
    let isDark = false;
    navySections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= navMid && rect.bottom >= navMid) isDark = true;
    });
    navbar.classList.toggle('dark', isDark);
  };

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();
}

export function mountFooter() {
  const host = document.getElementById('site-footer');
  if (!host) return;

  const serviceLinks = services
    .map(s => `<a href="service.html?slug=${encodeURIComponent(s.slug)}">${s.name}</a>`)
    .join('');

  host.innerHTML = `
    <footer data-bg="navy">
      <div class="wrap">
        <div class="fg">
          <div>
            <a href="index.html" class="brand" aria-label="beel Home">
              <img src="/beel-logo.png" alt="beel" class="brand-logo" />
            </a>
            <p>We build software for the future. Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise.</p>
          </div>

          <div>
            <h5>Navigation</h5>
            <a href="index.html">Home</a>
            <a href="services.html">Services</a>
            <a href="about.html">About</a>
            <a href="portfolio.html">Portfolio</a>
            <a href="technologies.html">Technologies</a>
            <a href="careers.html">Careers</a>
          </div>

          <div>
            <h5>Capabilities</h5>
            ${serviceLinks}
          </div>

          <div>
            <h5>Contact</h5>
            <a href="mailto:${contactConfig.email}">${contactConfig.email}</a>
            <a href="${contactConfig.phoneHref}">${contactConfig.phone}</a>
            <a href="${contactConfig.whatsapp}" target="_blank" rel="noopener">WhatsApp Direct ↗</a>
            <a href="${contactConfig.mapLink}" target="_blank" rel="noopener">${contactConfig.location} ↗</a>
          </div>

          <div>
            <h5>Connect</h5>
            <a href="discuss-project.html">Discuss Project</a>
            <a href="contact.html">Contact Form</a>
            <a href="${contactConfig.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a href="${contactConfig.instagram}" target="_blank" rel="noopener">Instagram ↗</a>
          </div>
        </div>

        <div class="btm">
          <span>© ${new Date().getFullYear()} beel. All rights reserved.</span>
          <span>
            <a href="privacy.html" style="display:inline;margin-right:18px;">Privacy Policy</a>
            <a href="terms.html" style="display:inline;">Terms &amp; Conditions</a>
          </span>
        </div>
      </div>
    </footer>
  `;
}

export function initMotion() {
  // Staggered word reveal for hero .mega .w spans
  document.querySelectorAll('.mega .w').forEach((w, i) => {
    w.style.transitionDelay = `${0.08 + i * 0.09}s`;
  });

  requestAnimationFrame(() => {
    document.documentElement.classList.add('go');
  });

  initParticleTexts();

  const reveals = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));

    const bads = document.querySelectorAll('.bad');
    const badIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('x');
          badIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    bads.forEach(el => badIo.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
    document.querySelectorAll('.bad').forEach(el => el.classList.add('x'));
  }

  // FAQ Accordions
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Video play/pause buttons
  document.querySelectorAll('[data-video-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-video-toggle');
      const video = document.getElementById(targetId);
      if (!video) return;
      if (video.paused) {
        video.play().catch(() => {});
        btn.textContent = 'PAUSE FILM';
      } else {
        video.pause();
        btn.textContent = 'PLAY FILM';
      }
    });
  });
}

import { mountHeader, mountFooter, initMotion } from './layout.js';
import {
  services, projects, solutionAreas, stacks, steps, faqs, team, clientHighlights, contactConfig
} from './data.js';

function getCardVariant(index) {
  const mod = index % 3;
  if (mod === 1) return 'variant-powder';
  if (mod === 2) return 'variant-cream';
  return '';
}

function renderDots() {
  return `<div class="dots" aria-hidden="true">${'<i></i>'.repeat(8)}</div>`;
}

function renderServiceGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = services.map((s, i) => `
    <a href="service.html?slug=${encodeURIComponent(s.slug)}" class="mc ${getCardVariant(i)} rv">
      ${renderDots()}
      <div>
        <div class="n">0${i + 1}</div>
        <h3>${s.name}</h3>
        <p>${s.tagline}</p>
      </div>
      <div class="mc-meta">
        <span><strong>${s.stat}</strong> · ${s.statLabel}</span>
        <span aria-hidden="true">→</span>
      </div>
    </a>
  `).join('');
}

function renderProjectCard(p, i = 0) {
  const variants = ['', 'variant-powder', 'variant-cream', 'variant-dashed'];
  const variant = variants[i % variants.length];
  return `
    <a href="project.html?slug=${encodeURIComponent(p.slug)}" class="mc ${variant} rv">
      ${renderDots()}
      <div>
        <div class="n">0${i + 1}</div>
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.72;margin-top:14px;">${p.category} • ${p.industry}</div>
        <h3>${p.name}</h3>
        <p>${p.subtitle}</p>
      </div>
      <div class="mc-meta">
        <span>${p.platform}</span>
        <span aria-hidden="true">→</span>
      </div>
    </a>
  `;
}

function renderFeaturedProjects() {
  const el = document.getElementById('home-projects');
  if (!el) return;
  el.innerHTML = projects.slice(0, 4).map((p, i) => renderProjectCard(p, i)).join('');
}

function renderProcessSteps() {
  const el = document.getElementById('process-grid');
  if (!el) return;
  el.innerHTML = steps.map(([title, desc], i) => `
    <div class="mc ${getCardVariant(i)} rv">
      ${renderDots()}
      <div>
        <div class="n">0${i + 1}</div>
        <h3>${title.replace(/^\d+\.\s*/, '')}</h3>
        <p>${desc}</p>
      </div>
    </div>
  `).join('');
}

function renderTechMatrix() {
  const el = document.getElementById('tech-grid');
  if (!el) return;
  el.innerHTML = Object.entries(stacks).map(([cat, items]) => `
    <div class="tech-card rv">
      <h3>${cat}</h3>
      <div class="tech-pills">
        ${items.map(item => `<span class="tech-pill">${item}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderClientHighlights() {
  const el = document.getElementById('client-highlights');
  if (!el) return;
  el.innerHTML = clientHighlights.map(([cat, title, desc], i) => `
    <div class="mc ${getCardVariant(i)} rv">
      ${renderDots()}
      <div>
        <div class="n">0${i + 1}</div>
        <h3>${title}</h3>
        <p>${desc}</p>
      </div>
      <div class="mc-meta">
        <span>${cat}</span>
      </div>
    </div>
  `).join('');
}

function renderFaqs() {
  const el = document.getElementById('faq-list');
  if (!el) return;
  el.innerHTML = faqs.map(([q, a]) => `
    <div class="faq-item">
      <button type="button" class="faq-q" aria-expanded="false">
        <span>${q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-a">
        <div class="faq-a-inner"><p>${a}</p></div>
      </div>
    </div>
  `).join('');
}

function renderTeam() {
  const el = document.getElementById('team-grid');
  if (!el) return;
  el.innerHTML = team.map((m, i) => `
    <article class="team-card rv">
      <div class="team-thumb">
        <img src="${m.image}" alt="${m.name}, ${m.role} at Beel Officials" loading="lazy" />
        <span class="team-num">0${i + 1}</span>
      </div>
      <div class="team-body">
        <span class="team-role">${m.role}</span>
        <h3>${m.name}</h3>
        <p style="margin-top:8px;font-size:15px;color:var(--ink-2);">${m.bio}</p>
      </div>
    </article>
  `).join('');
}

function initPortfolioPage() {
  const grid = document.getElementById('portfolio-grid');
  const bar = document.getElementById('portfolio-filters');
  const countEl = document.getElementById('portfolio-count');
  if (!grid || !bar) return;

  const categories = ['All', 'Web Projects', 'Mobile Apps'];
  let active = 'All';

  const matches = (p, cat) => {
    if (cat === 'All') return true;
    if (cat === 'Web Projects') {
      return ['Web Projects', 'Websites', 'Web Apps', 'Business Software', 'E-commerce'].includes(p.category);
    }
    if (cat === 'Mobile Apps') {
      return p.category === 'Mobile Apps' || p.tags.some(t => /mobile|ios|android/i.test(t));
    }
    return p.category === cat;
  };

  const draw = () => {
    bar.innerHTML = categories.map(c => {
      const n = projects.filter(p => matches(p, c)).length;
      return `<button type="button" class="filter-btn ${active === c ? 'active' : ''}" data-cat="${c}">${c} <span>${String(n).padStart(2, '0')}</span></button>`;
    }).join('');

    const visible = projects.filter(p => matches(p, active));
    if (countEl) countEl.textContent = `Displaying ${visible.length} ${visible.length === 1 ? 'solution' : 'solutions'} · ${active}`;
    grid.innerHTML = visible.map((p, i) => renderProjectCard(p, i)).join('');
    initMotion();

    bar.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        active = btn.getAttribute('data-cat');
        draw();
      });
    });
  };

  draw();

  const solEl = document.getElementById('solution-areas');
  if (solEl) {
    solEl.innerHTML = solutionAreas.map(([title, desc], i) => `
      <div class="mc ${getCardVariant(i)} rv">
        <div>
          <div class="n">0${i + 1}</div>
          <h3>${title}</h3>
          <p>${desc}</p>
        </div>
      </div>
    `).join('');
  }
}

function initProjectDetailPage() {
  const host = document.getElementById('project-detail-root');
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const p = projects.find(item => item.slug === slug) || projects[0];
  document.title = `${p.name} — beel`;

  host.innerHTML = `
    <section class="page-hero" data-bg="cream">
      <div class="wrap">
        <a href="portfolio.html" class="tlink" style="margin-bottom:24px;">← Back to Portfolio</a>
        <div style="margin-top:12px;"><span class="eyebrow">${p.category} · ${p.industry}</span></div>
        <h1>${p.name}</h1>
        <p class="lead">${p.subtitle}</p>
        <div class="project-tags" style="margin-top:24px;">
          ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" data-bg="cream2">
      <div class="wrap">
        <div class="text-slot" data-particle-text="${p.name}" style="margin-bottom:48px;"></div>
        <div class="fit">
          <div>
            <span class="eyebrow">Overview</span>
            <p style="margin-top:16px;font-size:17px;line-height:1.65;color:var(--ink-2);">${p.overview}</p>
            <h3 style="margin-top:28px;font-size:24px;">The Challenge</h3>
            <p style="margin-top:10px;font-size:16px;line-height:1.6;color:var(--ink-2);">${p.challenge}</p>
          </div>
          <div>
            <span class="eyebrow">Beel Solution</span>
            <p style="margin-top:16px;font-size:17px;line-height:1.65;color:var(--ink-2);">${p.solution}</p>
            <h3 style="margin-top:28px;font-size:24px;">Design Direction</h3>
            <p style="margin-top:10px;font-size:16px;line-height:1.6;color:var(--ink-2);">${p.design}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section on-navy" data-bg="navy">
      <div class="wrap">
        <div class="sec-head">
          <div class="sec-head-copy">
            <span class="eyebrow">Key Capabilities</span>
            <h2>Engineered for <span class="it">clarity &amp; scale.</span></h2>
          </div>
        </div>
        <div class="cards-2">
          ${p.features.map(([fTitle, fDesc], i) => `
            <div class="mc ${i % 2 === 1 ? 'variant-powder' : ''} rv" style="border:1px solid rgba(249,236,224,0.16);">
              <div>
                <div class="n">0${i + 1}</div>
                <h3>${fTitle}</h3>
                <p>${fDesc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function initServiceDetailPage() {
  const host = document.getElementById('service-detail-root');
  if (!host) return;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const s = services.find(item => item.slug === slug) || services[0];
  document.title = `${s.name} — beel`;

  host.innerHTML = `
    <section class="page-hero" data-bg="cream">
      <div class="wrap">
        <a href="services.html" class="tlink" style="margin-bottom:24px;">← All Services</a>
        <div style="margin-top:12px;"><span class="eyebrow">${s.shortName}</span></div>
        <h1>${s.name}</h1>
        <p class="lead">${s.description}</p>
        <div class="hero-actions">
          <a href="discuss-project.html" class="pill pill-navy"><span>Discuss ${s.shortName} Project</span><span class="ar">→</span></a>
        </div>
      </div>
    </section>

    <section class="section" data-bg="cream2">
      <div class="wrap">
        <div class="split-grid">
          <div>
            <span class="eyebrow">Core Capabilities</span>
            <h2 style="margin-top:16px;font-size:clamp(32px,3.6vw,52px);line-height:1;">${s.tagline}</h2>
            <div class="fit" style="grid-template-columns:1fr;margin-top:32px;">
              <div class="yes">
                <ul>
                  ${s.capabilities.map(c => `<li>${c}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
          <div class="mc">
            <div>
              <div class="n">${s.stat}</div>
              <h3>${s.statLabel}</h3>
              <p style="margin-top:18px;">Primary Technology Stack:</p>
              <div class="tech-pills" style="margin-top:14px;">
                ${s.tech.map(t => `<span class="tech-pill" style="background:rgba(249,236,224,0.1);color:var(--cream);border-color:rgba(249,236,224,0.2);">${t}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const statusEl = document.getElementById('contact-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const description = String(data.get('description') || '').trim();
    const website = String(data.get('website') || '').trim();

    if (website) return;
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || !budget || description.length < 20) {
      statusEl.className = 'form-status show error';
      statusEl.textContent = 'Please complete all fields (name, valid email, service, budget, and at least 20 characters describing your project).';
      return;
    }

    statusEl.className = 'form-status show';
    statusEl.textContent = 'Sending your brief to Beel Officials...';

    try {
      const res = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name, email, service, budget, message: description,
          _subject: 'New project inquiry — Beel Officials',
          _replyto: email, _template: 'table'
        })
      });
      if (!res.ok) throw new Error('Request failed');
      statusEl.className = 'form-status show success';
      statusEl.textContent = 'Thank you. Your architectural brief has been sent — our team responds within 4 hours.';
      form.reset();
    } catch {
      statusEl.className = 'form-status show error';
      statusEl.textContent = `Could not submit online right now. Please email us directly at ${contactConfig.email} or WhatsApp ${contactConfig.phone}.`;
    }
  });
}

function initDiscussProjectForm() {
  const form = document.getElementById('discuss-form');
  if (!form) return;
  const statusEl = document.getElementById('discuss-status');

  // Interactive choice pills
  document.querySelectorAll('[data-choice-group]').forEach(group => {
    const multi = group.getAttribute('data-multi') === 'true';
    const hiddenInput = document.getElementById(group.getAttribute('data-target'));
    group.querySelectorAll('.choice-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        if (multi) {
          pill.classList.toggle('selected');
          const selected = [...group.querySelectorAll('.choice-pill.selected')].map(el => el.getAttribute('data-val'));
          if (selected.length === 0) pill.classList.add('selected');
          if (hiddenInput) {
            hiddenInput.value = [...group.querySelectorAll('.choice-pill.selected')].map(el => el.getAttribute('data-val')).join(', ');
          }
        } else {
          group.querySelectorAll('.choice-pill').forEach(el => el.classList.remove('selected'));
          pill.classList.add('selected');
          if (hiddenInput) hiddenInput.value = pill.getAttribute('data-val');
        }
      });
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const description = String(data.get('description') || '').trim();
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || description.length < 15) {
      statusEl.className = 'form-status show error';
      statusEl.textContent = 'Please enter your name, a valid work email, and at least 15 characters describing your project vision.';
      return;
    }

    statusEl.className = 'form-status show';
    statusEl.textContent = 'Transmitting engineering brief...';

    try {
      const res = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company: data.get('company') || '',
          phone: data.get('phone') || '',
          services: data.get('services') || 'Custom Software',
          scope: data.get('scope') || 'MVP from Scratch',
          timeline: data.get('timeline') || 'Standard Sprint (2-3 months)',
          budget: data.get('budget') || '$15k - $30k',
          message: description,
          _subject: 'New Project Scope Brief — Beel Officials',
          _replyto: email,
          _template: 'table'
        })
      });
      if (!res.ok) throw new Error('Failed');
      statusEl.className = 'form-status show success';
      statusEl.textContent = 'Engineering brief received! Our solutions architects will reply within 4 hours.';
      form.reset();
    } catch {
      statusEl.className = 'form-status show error';
      statusEl.textContent = `Submission failed. Please email ${contactConfig.email} or message us on WhatsApp (${contactConfig.phone}).`;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  mountHeader();
  mountFooter();
  renderServiceGrid('home-services');
  renderServiceGrid('all-services');
  renderFeaturedProjects();
  renderProcessSteps();
  renderTechMatrix();
  renderClientHighlights();
  renderFaqs();
  renderTeam();
  initPortfolioPage();
  initProjectDetailPage();
  initServiceDetailPage();
  initContactForm();
  initDiscussProjectForm();
  initMotion();
});

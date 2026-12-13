import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import ParticleText from '@/components/ParticleText';
import FaqAccordion from '@/components/FaqAccordion';
import { fetchServices, fetchProjects, fetchFaqs } from '@/lib/queries';
import { steps, clientHighlights } from '@/lib/seed-data';

export const revalidate = 300;

function cardVariant(i) {
  const mod = i % 3;
  if (mod === 1) return 'variant-powder';
  if (mod === 2) return 'variant-cream';
  return '';
}

function Dots() {
  return (
    <div className="dots" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => <i key={i} />)}
    </div>
  );
}

export default async function HomePage() {
  const [services, projects, faqs] = await Promise.all([
    fetchServices(),
    fetchProjects(),
    fetchFaqs()
  ]);

  return (
    <>
      <HeroSection />

      {/* TRUST MARQUEE */}
      <div className="trust" data-bg="navy">
        <div className="marquee-track">
          <div className="marquee-group">
            <span>We build software for the future</span><i className="m-sep" />
            <span>Custom Enterprise Software Systems</span><i className="m-sep" />
            <span>Artificial Intelligence &amp; Cloud</span><i className="m-sep" />
            <span>Automation • Web • Mobile</span><i className="m-sep" />
            <span>99.99% Target SLA</span><i className="m-sep" />
            <span>Global Delivery</span><i className="m-sep" />
          </div>
          <div className="marquee-group" aria-hidden="true">
            <span>We build software for the future</span><i className="m-sep" />
            <span>Custom Enterprise Software Systems</span><i className="m-sep" />
            <span>Artificial Intelligence &amp; Cloud</span><i className="m-sep" />
            <span>Automation • Web • Mobile</span><i className="m-sep" />
            <span>99.99% Target SLA</span><i className="m-sep" />
            <span>Global Delivery</span><i className="m-sep" />
          </div>
        </div>
      </div>

      {/* ENGINEERING EXCELLENCE */}
      <section id="capabilities" className="section" data-bg="cream2">
        <div className="wrap split-grid">
          <div className="rv">
            <span className="eyebrow">Engineering Excellence // Resilient Scale</span>
            <h2 style={{ marginTop: '18px', fontSize: 'clamp(36px,4.4vw,68px)', lineHeight: 0.96, letterSpacing: '-0.04em' }}>
              Architected for scale.<br />
              Engineered for <span className="it">tomorrow.</span>
            </h2>
            <p style={{ marginTop: '20px', fontSize: '17px', lineHeight: 1.65, color: 'var(--ink-2)', maxWidth: '580px' }}>
              beel brings uncompromising technical rigor
              and modern UI/UX design to every project. We build bespoke software,
              intelligent AI workflows, and resilient cloud infrastructures that give
              growing businesses a distinct unfair advantage.
            </p>
            <div className="spec-pills">
              <span className="spec-pill"><i /> Distributed Microservices</span>
              <span className="spec-pill"><i /> Multi-Region Cloud</span>
              <span className="spec-pill"><i /> Autonomous AI Pipelines</span>
            </div>
            <div className="hero-actions" style={{ marginTop: '28px' }}>
              <Link href="/about" className="pill pill-navy">
                <span>Discover Our Story</span>
                <span className="ar">→</span>
              </Link>
              <Link href="/discuss-project" className="tlink">
                <span>Discuss Your Project</span>
                <span className="ar">→</span>
              </Link>
            </div>
          </div>

          <ParticleText text="99.99%" />
        </div>
      </section>

      {/* ENGINEERING IN MOTION */}
      <section className="section" data-bg="cream">
        <div className="wrap split-grid">
          <div>
            <span className="eyebrow">Engineering in Motion</span>
            <h2 style={{ marginTop: '16px', fontSize: 'clamp(34px,4.4vw,68px)', lineHeight: 0.96, letterSpacing: '-0.04em' }}>
              Behind the code.<br />Craftsmanship in <span className="it">every commit.</span>
            </h2>
            <p style={{ marginTop: '18px', fontFamily: 'var(--serif)', fontSize: 'clamp(17px,1.4vw,21px)', lineHeight: 1.45, color: 'var(--ink-2)', maxWidth: '580px' }}>
              Take an inside look at how beel brings strategy, human-centered UI/UX design, and resilient engineering together.
            </p>
            <div style={{ marginTop: '24px' }}>
              <Link href="/about" className="tlink">About beel <span className="ar">→</span></Link>
            </div>
          </div>

          <ParticleText text="beel." serif />
        </div>
      </section>

      {/* SERVICES (Light How-We-Deliver Style) */}
      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">What We Do</span>
              <h2>We build software <span className="it">for the future.</span></h2>
              <p>Custom Enterprise Software Systems • AI • Cloud • Automation • Web • Mobile. Engineered for resilience and everyday clarity.</p>
            </div>
            <Link href="/services" className="tlink">Explore all services <span className="ar">→</span></Link>
          </div>
          <div className="cards-3">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className={`mc ${cardVariant(i)} rv`}>
                <Dots />
                <div>
                  <div className="n">0{i + 1}</div>
                  <h3>{s.name}</h3>
                  <p>{s.tagline}</p>
                </div>
                <div className="mc-meta">
                  <span><strong>{s.stat}</strong> · {s.stat_label || s.statLabel}</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED PORTFOLIO */}
      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Selected Portfolio</span>
              <h2>Pristine UI/UX design.<br /><span className="it">Tested engineering.</span></h2>
              <p>A curated selection of our mobile apps and web platforms, presented with clean light-theme UI UX mockups.</p>
            </div>
            <Link href="/portfolio" className="tlink">Full portfolio <span className="ar">→</span></Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 4).map((p) => (
              <Link key={p.slug} href={`/portfolio/${p.slug}`} className="portfolio-card-simple has-image rv">
                <div className="portfolio-preview-frame">
                  <img
                    src={p.image || '/portfolio/nexus-ai-hub.png'}
                    alt={`${p.name} — ${p.platform}`}
                    loading="lazy"
                  />
                  <span className="portfolio-preview-pill">{p.platform}</span>
                </div>
                <div className="portfolio-card-content">
                  <div className="pcs-top">
                    <span className="pcs-badge">{p.category}</span>
                    <span className="pcs-industry">{p.industry}</span>
                  </div>
                  <div className="pcs-body" style={{ marginTop: '14px' }}>
                    <h3>{p.name}</h3>
                    <p>{p.subtitle}</p>
                  </div>
                  {Array.isArray(p.tags) && p.tags.length > 0 && (
                    <div className="project-tags" style={{ marginTop: '14px', paddingTop: 0 }}>
                      {p.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="project-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  <div className="pcs-foot" style={{ marginTop: '18px' }}>
                    <span>View Case Study</span>
                    <span className="pcs-arrow" aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">How We Deliver</span>
              <h2>From architectural blueprint<br />to <span className="it">zero-downtime release.</span></h2>
              <p>An agile, transparent engineering cadence designed for speed, clarity, and dependable milestones.</p>
            </div>
            <div style={{ width: 'min(300px, 100%)' }}>
              <ParticleText text="10x" style={{ height: '160px' }} />
            </div>
          </div>
          <div className="cards-3">
            {steps.map(([title, desc], i) => (
              <div key={title} className={`mc ${cardVariant(i)} rv`}>
                <Dots />
                <div>
                  <div className="n">0{i + 1}</div>
                  <h3>{title.replace(/^\d+\.\s*/, '')}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT HIGHLIGHTS */}
      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Working With beel</span>
              <h2>Good software starts with<br />a <span className="it">good working relationship.</span></h2>
              <p>Clear communication, care in the work and a shared understanding of what comes next.</p>
            </div>
            <div style={{ width: 'min(300px, 100%)' }}>
              <ParticleText text="100%" style={{ height: '160px' }} />
            </div>
          </div>
          <div className="cards-3">
            {clientHighlights.map(([cat, title, desc], i) => (
              <div key={title} className={`mc ${cardVariant(i)} rv`}>
                <Dots />
                <div>
                  <div className="n">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
                <div className="mc-meta">
                  <span>{cat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Frequent Questions</span>
              <h2>Everything you need to know<br /><span className="it">before we build.</span></h2>
            </div>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="closing" data-bg="cream">
        <div className="wrap split-grid">
          <div>
            <h2>Ready to build software <span className="it">for the future?</span></h2>
            <p>Share your architectural goals with our senior engineering team. We respond within 4 hours with a clear technical path forward.</p>
            <div className="hero-actions" style={{ marginTop: '36px' }}>
              <Link href="/discuss-project" className="pill pill-navy">
                <span>Discuss Your Project</span>
                <span className="ar">→</span>
              </Link>
              <Link href="/contact" className="pill pill-line">
                <span>Contact Us</span>
                <span className="ar">→</span>
              </Link>
            </div>
          </div>
          <ParticleText text="?" serif />
        </div>
      </section>
    </>
  );
}

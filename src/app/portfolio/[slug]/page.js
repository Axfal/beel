import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { fetchProject } from '@/lib/queries';

export const revalidate = 300;

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const p = await fetchProject(slug);

  const heroWord = p.category === 'Mobile Apps' ? 'mobile.' : 'craft.';

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <Link href="/portfolio" className="tlink" style={{ marginBottom: '24px' }}>← Back to Portfolio</Link>
            <div style={{ marginTop: '12px' }}><span className="eyebrow">{p.category} · {p.industry}</span></div>
            <h1>{p.name}</h1>
            <p className="lead">{p.subtitle}</p>
            <div className="project-tags" style={{ marginTop: '24px' }}>
              {(p.tags || []).map((t) => <span key={t} className="project-tag">{t}</span>)}
            </div>
          </div>
          <ParticleText text={heroWord} serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          {p.image && (
            <div className="portfolio-detail-showcase">
              <img src={p.image} alt={`${p.name} — ${p.platform}`} />
            </div>
          )}

          {/* Structured Project Summary */}
          <div className="cards-3" style={{ marginBottom: '48px' }}>
            <div className="tech-card">
              <h3>Industry</h3>
              <p style={{ fontSize: '15px', color: 'var(--ink-2)' }}>{p.industry}</p>
            </div>
            <div className="tech-card">
              <h3>Platform</h3>
              <p style={{ fontSize: '15px', color: 'var(--ink-2)' }}>{p.platform}</p>
            </div>
            <div className="tech-card">
              <h3>Delivery Scope</h3>
              <p style={{ fontSize: '15px', color: 'var(--ink-2)' }}>{p.scope}</p>
            </div>
          </div>

          <div className="fit">
            <div>
              <span className="eyebrow">01. Project Overview</span>
              <p style={{ marginTop: '16px', fontSize: '17px', lineHeight: 1.65, color: 'var(--ink-2)' }}>{p.overview}</p>
              <h3 style={{ marginTop: '28px', fontSize: '24px' }}>The Challenge</h3>
              <p style={{ marginTop: '10px', fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)' }}>{p.challenge}</p>
            </div>
            <div>
              <span className="eyebrow">02. Engineering Solution</span>
              <p style={{ marginTop: '16px', fontSize: '17px', lineHeight: 1.65, color: 'var(--ink-2)' }}>{p.solution}</p>
              <h3 style={{ marginTop: '28px', fontSize: '24px' }}>Design &amp; UX Direction</h3>
              <p style={{ marginTop: '10px', fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)' }}>{p.design}</p>
            </div>
          </div>

          {Array.isArray(p.journey) && p.journey.length > 0 && (
            <div style={{ marginTop: '56px' }}>
              <span className="eyebrow">03. End-to-End User Workflow</span>
              <div className="cards-3" style={{ marginTop: '24px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
                {p.journey.map((step, idx) => (
                  <div key={step} className="tech-card">
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '28px', color: '#4A8F00', marginBottom: '8px' }}>
                      0{idx + 1}
                    </div>
                    <p style={{ fontSize: '15px', lineHeight: 1.5, color: 'var(--navy)' }}>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Key Capabilities</span>
              <h2>Engineered for <span className="it">clarity &amp; scale.</span></h2>
            </div>
          </div>
          <div className="cards-2">
            {(p.features || []).map(([fTitle, fDesc], i) => (
              <div key={fTitle} className={`mc ${i % 3 === 1 ? 'variant-powder' : i % 3 === 2 ? 'variant-cream' : ''} rv`}>
                <div className="dots" aria-hidden="true">{Array.from({ length: 8 }).map((_, idx) => <i key={idx} />)}</div>
                <div>
                  <div className="n">0{i + 1}</div>
                  <h3>{fTitle}</h3>
                  <p>{fDesc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" data-bg="cream2">
        <div className="wrap split-grid">
          <div>
            <h2>Want a system built <span className="it">like this?</span></h2>
            <p>Let&apos;s discuss your product requirements and architectural roadmap.</p>
            <div className="hero-actions" style={{ marginTop: '36px' }}>
              <Link href="/discuss-project" className="pill pill-navy"><span>Discuss Your Project</span><span className="ar">→</span></Link>
            </div>
          </div>
          <ParticleText text="?" serif />
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { fetchService } from '@/lib/queries';

export const revalidate = 300;

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const s = await fetchService(slug);

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <Link href="/services" className="tlink" style={{ marginBottom: '24px' }}>← All Services</Link>
            <div style={{ marginTop: '12px' }}><span className="eyebrow">{s.short_name || s.shortName}</span></div>
            <h1>{s.name}</h1>
            <p className="lead">{s.description}</p>
            <div className="hero-actions">
              <Link href="/discuss-project" className="pill pill-navy"><span>Discuss {s.short_name || s.shortName} Project</span><span className="ar">→</span></Link>
            </div>
          </div>
          <ParticleText text={s.stat || '10x'} />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="split-grid">
            <div>
              <span className="eyebrow">Core Capabilities</span>
              <h2 style={{ marginTop: '16px', fontSize: 'clamp(32px,3.6vw,52px)', lineHeight: 1 }}>{s.tagline}</h2>
              <div className="fit" style={{ gridTemplateColumns: '1fr', marginTop: '32px' }}>
                <div className="yes">
                  <ul>
                    {(s.capabilities || []).map((c) => <li key={c}>{c}</li>)}
                  </ul>
                </div>
              </div>
            </div>
            <div className="mc">
              <div>
                <div className="n">{s.stat}</div>
                <h3>{s.stat_label || s.statLabel}</h3>
                <p style={{ marginTop: '18px' }}>Primary Engineering Stack:</p>
                <div className="tech-pills" style={{ marginTop: '14px' }}>
                  {(s.tech || []).map((t) => (
                    <span key={t} className="tech-pill" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--cream)', borderColor: 'rgba(255,255,255,0.2)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="closing" data-bg="cream">
        <div className="wrap split-grid">
          <div>
            <h2>Ready to start <span className="it">engineering?</span></h2>
            <p>Share your requirements and receive an architectural plan within 4 hours.</p>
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

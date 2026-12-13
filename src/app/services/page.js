import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { fetchServices } from '@/lib/queries';
import { steps } from '@/lib/seed-data';

export const revalidate = 300;
export const metadata = { title: 'Services — beel' };

function cardVariant(i) {
  const mod = i % 3;
  if (mod === 1) return 'variant-powder';
  if (mod === 2) return 'variant-cream';
  return '';
}

export default async function ServicesPage() {
  const services = await fetchServices();

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Enterprise Engineering Capabilities</span>
            <h1>We build software for the future. <span className="it ul">Without compromise.</span></h1>
            <p className="lead">Custom Enterprise Software Systems • AI • Cloud • Automation • Web • Mobile. Designed with elegance, engineered with discipline.</p>
          </div>
          <ParticleText text="build." serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Full Lifecycle Software Engineering</span>
              <h2>Six core <span className="it">disciplines.</span></h2>
            </div>
          </div>
          <div className="cards-3">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className={`mc ${cardVariant(i)} rv`}>
                <div className="dots" aria-hidden="true">{Array.from({ length: 8 }).map((_, idx) => <i key={idx} />)}</div>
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

      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">How We Deliver</span>
              <h2>Six-stage <span className="it">engineering cadence.</span></h2>
            </div>
          </div>
          <div className="cards-3">
            {steps.map(([title, desc], i) => (
              <div key={title} className={`mc ${cardVariant(i)} rv`}>
                <div className="dots" aria-hidden="true">{Array.from({ length: 8 }).map((_, idx) => <i key={idx} />)}</div>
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

      <section className="closing" data-bg="cream2">
        <div className="wrap split-grid">
          <div>
            <h2>Have a system to <span className="it">architect?</span></h2>
            <p>Configure your project scope, timeline, and deliverables in our interactive project portal.</p>
            <div className="hero-actions" style={{ marginTop: '36px' }}>
              <Link href="/discuss-project" className="pill pill-navy"><span>Discuss Your Project</span><span className="ar">→</span></Link>
            </div>
          </div>
          <ParticleText text="10x" />
        </div>
      </section>
    </>
  );
}

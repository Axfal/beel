import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import PortfolioExplorer from '@/components/PortfolioExplorer';
import { fetchProjects } from '@/lib/queries';
import { solutionAreas } from '@/lib/seed-data';

export const revalidate = 300;
export const metadata = { title: 'Portfolio — beel' };

export default async function PortfolioPage() {
  const projects = await fetchProjects();

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Selected Portfolio &amp; Work</span>
            <h1>Web &amp; mobile products. <span className="it ul">Clean light UI/UX.</span></h1>
            <p className="lead">A curated showcase of responsive web platforms, native mobile applications, and intelligent cloud systems. Every interface is designed with human-centered light-theme UI UX aesthetics and engineered for resilience.</p>
          </div>
          <ParticleText text="work." serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <PortfolioExplorer projects={projects} />
        </div>
      </section>

      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Engineering Domains</span>
              <h2>Specialized solutions. <span className="it">Uncompromising rigor.</span></h2>
              <p>Whether you require high-throughput cloud platforms, intelligent automated workflows, or cross-platform mobile apps, beel delivers production-ready systems.</p>
            </div>
          </div>
          <div className="cards-2">
            {solutionAreas.map(([title, desc], i) => (
              <div key={title} className={`mc ${i % 3 === 1 ? 'variant-powder' : i % 3 === 2 ? 'variant-cream' : ''} rv`}>
                <div className="dots" aria-hidden="true">{Array.from({ length: 8 }).map((_, idx) => <i key={idx} />)}</div>
                <div>
                  <div className="n">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" data-bg="cream2">
        <div className="wrap">
          <h2>Have an architectural challenge <span className="it">in mind?</span></h2>
          <p>Our senior engineering architects will structure a comprehensive delivery blueprint.</p>
          <div className="hero-actions" style={{ marginTop: '36px' }}>
            <Link href="/discuss-project" className="pill pill-navy"><span>Discuss Custom Solution</span><span className="ar">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}

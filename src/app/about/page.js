import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { fetchTeam } from '@/lib/queries';

export const revalidate = 300;
export const metadata = { title: 'About — beel' };

export default async function AboutPage() {
  const team = await fetchTeam();

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Engineering Heritage // About beel</span>
            <h1>Software crafted for scale. <span className="it ul">Built for tomorrow.</span></h1>
            <p className="lead">beel unites deep computer science principles, human-centered UI/UX design, and dedicated client partnership under one roof.</p>
          </div>
          <ParticleText text="beel." serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap split-grid">
          <div className="rv">
            <span className="eyebrow">Architected for Scale</span>
            <h2 style={{ marginTop: '16px', fontSize: 'clamp(34px,4vw,58px)', lineHeight: 0.98 }}>
              Senior engineers.<br />
              <span className="it">Thoughtful product architects.</span>
            </h2>
            <p style={{ marginTop: '20px', fontSize: '17px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
              We build software for the future: Custom Enterprise Software Systems, AI, Cloud, Automation, Web, and Mobile.
              Our Lahore-based engineering center partners with high-growth startups and global enterprises across North America, EMEA, and Asia.
            </p>
            <p style={{ marginTop: '14px', fontSize: '16px', lineHeight: 1.65, color: 'var(--ink-2)' }}>
              From initial architecture whiteboarding to high-concurrency production deployments, we prioritize maintainable code, sub-second latency, and interfaces that elevate your brand.
            </p>
            <div className="hero-meta-stats">
              <div className="hero-meta-item"><strong>99.99%</strong><span>Architecture SLA</span></div>
              <div className="hero-meta-item"><strong>&lt; 8ms</strong><span>P99 Edge Latency</span></div>
              <div className="hero-meta-item"><strong>Zero-Fail</strong><span>High-Concurrency</span></div>
            </div>
          </div>

          <ParticleText text="scale." serif />
        </div>
      </section>

      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="fit">
            <div className="yes">
              <span className="label">Our Engineering Code</span>
              <ul>
                <li>Pristine light-theme &amp; dark-theme UI/UX design systems</li>
                <li>Strongly typed, self-documenting codebases with 90%+ coverage</li>
                <li>Fault-tolerant distributed architectures &amp; automated failovers</li>
                <li>Transparent agile sprints with real-time issue telemetry</li>
              </ul>
            </div>
            <div className="no">
              <span className="label">What We Refuse To Ship</span>
              <ul>
                <li>Fragile prototypes disguised as production systems</li>
                <li>Bloated dependencies that slow down your team</li>
                <li>Black-box handoffs without documentation or observability</li>
                <li>Vanity AI features that fail to solve real operational bottlenecks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Executive Leadership</span>
              <h2>Meet Our <span className="it">Leadership.</span></h2>
              <p>The visionary minds and technical architects driving engineering excellence at beel.</p>
            </div>
          </div>
          <div className="cards-3">
            {team.map((m, i) => (
              <article key={m.name} className="team-card rv">
                <div className="team-thumb">
                  <img src={m.image} alt={`${m.name}, ${m.role} at beel`} loading="lazy" />
                  <span className="team-num">0{i + 1}</span>
                </div>
                <div className="team-body">
                  <span className="team-role">{m.role}</span>
                  <h3>{m.name}</h3>
                  <p style={{ marginTop: '8px', fontSize: '15px', color: 'var(--ink-2)' }}>{m.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing" data-bg="cream">
        <div className="wrap">
          <h2>Work with our <span className="it">leadership.</span></h2>
          <p>Curious minds. Shared standards. A considered approach to enterprise engineering.</p>
          <div className="hero-actions" style={{ marginTop: '36px' }}>
            <Link href="/discuss-project" className="pill pill-navy"><span>Discuss Your Project</span><span className="ar">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}

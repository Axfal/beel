import { contactConfig } from '@/lib/seed-data';

export const metadata = { title: 'Careers — beel' };

export default function CareersPage() {
  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap">
          <span className="eyebrow">Careers &amp; Culture</span>
          <h1>Curious minds. <span className="it ul">Shared standards.</span></h1>
          <p className="lead">Join our Lahore-based engineering center building custom software, AI systems, cloud infrastructure, and mobile products for global clients.</p>
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap">
          <div className="fit">
            <div className="yes">
              <span className="label">What We Value</span>
              <ul>
                <li>Strong computer science fundamentals and clean architecture</li>
                <li>Ownership, clear written communication, and high craft</li>
                <li>Pragmatic AI &amp; cloud engineering without hype</li>
                <li>Respect for human-centered UI/UX design</li>
              </ul>
            </div>
            <div className="no">
              <span className="label">How To Apply</span>
              <ul>
                <li>Send your GitHub, portfolio, or CV to <a href={`mailto:${contactConfig.email}`} className="tlink">{contactConfig.email}</a></li>
                <li>Tell us about one system you built and what you&apos;d improve today</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { contactConfig } from '@/lib/seed-data';

export const metadata = {
  title: 'Terms of Service — beel',
  description: 'Terms of Service governing website access, custom software engineering inquiries, and enterprise product licensing at beel.'
};

const sections = [
  ['01', 'acceptance', 'Acceptance of Terms'],
  ['02', 'services-licensing', 'Scope of Services & Enterprise Licensing'],
  ['03', 'ip-ownership', 'Intellectual Property & Ownership'],
  ['04', 'confidentiality', 'Confidentiality & Mutual NDAs'],
  ['05', 'warranties-liability', 'Disclaimers & Limitation of Liability'],
  ['06', 'governing-contact', 'Updates & Legal Contact']
];

export default function TermsPage() {
  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Legal &amp; Governance</span>
            <h1>Terms of <span className="it">Service.</span></h1>
            <p className="lead">
              The terms and conditions governing access to the beel platform, engineering consultations, and enterprise software licensing inquiries.
            </p>
            <div className="hero-actions">
              <Link href="/privacy" className="pill pill-line">
                <span>Read Privacy Policy</span>
                <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <ParticleText text="terms." serif />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap legal-layout">
          <aside className="legal-sidebar">
            <div>
              <span className="pcs-badge">Effective · Dec 2026</span>
              <h3 style={{ marginTop: '14px' }}>On This Page</h3>
            </div>
            <ul className="legal-toc">
              {sections.map(([num, id, label]) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span>{num}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div style={{ paddingTop: '16px', borderTop: '1px solid var(--line)', fontSize: '13.5px', color: 'var(--ink-2)' }}>
              <strong style={{ display: 'block', color: 'var(--navy)', marginBottom: '4px' }}>Legal Contact</strong>
              <a href={`mailto:${contactConfig.email}`} className="tlink">{contactConfig.email}</a>
            </div>
          </aside>

          <article className="legal-doc">
            <div className="legal-block" id="acceptance">
              <span className="legal-num">01 / AGREEMENT</span>
              <h2>Acceptance of Terms</h2>
              <p>
                By accessing or using the beel website, reviewing our service capabilities, or submitting a project or enterprise licensing brief, you agree to comply with these Terms of Service. If you are entering into these terms on behalf of a company or organization, you represent that you have authority to bind that entity.
              </p>
            </div>

            <div className="legal-block" id="services-licensing">
              <span className="legal-num">02 / ENGAGEMENTS</span>
              <h2>Scope of Services &amp; Enterprise Licensing</h2>
              <p>
                All engineering descriptions, architectural blueprints, case studies, and enterprise product showcases (including Pulse POS, Pulse CRM, Pulse ERP, Pulse AI Desk, Pulse HMS, and Pulse Cloud Ops) displayed on this site are provided for informational purposes.
              </p>
              <ul>
                <li><strong>No Binding Commitment Online:</strong> Submitting a contact form or project configurator brief initiates an architectural consultation and does not constitute a binding service or license agreement.</li>
                <li><strong>Written Master Agreements:</strong> Production deliverables, timelines, milestones, SLAs, support tiers, and commercial fees are governed exclusively by separate written Master Services Agreements (MSA) or Enterprise Software License Agreements signed by both parties.</li>
              </ul>
            </div>

            <div className="legal-block" id="ip-ownership">
              <span className="legal-num">03 / INTELLECTUAL PROPERTY</span>
              <h2>Intellectual Property &amp; Ownership</h2>
              <p>
                All brand marks, visual design systems, UI previews, code architectures, copy, and product assets published on this website are the exclusive intellectual property of beel and are protected under applicable copyright and trademark laws.
              </p>
              <p>
                For custom client software engagements, full ownership and assignment of bespoke source code and deliverables are transferred to the client upon completion of contractual milestones as explicitly defined in the governing Master Services Agreement.
              </p>
            </div>

            <div className="legal-block" id="confidentiality">
              <span className="legal-num">04 / CONFIDENTIALITY</span>
              <h2>Confidentiality &amp; Mutual NDAs</h2>
              <p>
                beel treats all client architectures, business models, and technical requirements submitted during discovery as strictly confidential. Upon request, we execute a formal Mutual Non-Disclosure Agreement before any sensitive credentials, proprietary datasets, or internal documentation are exchanged.
              </p>
            </div>

            <div className="legal-block" id="warranties-liability">
              <span className="legal-num">05 / LIABILITY</span>
              <h2>Disclaimers &amp; Limitation of Liability</h2>
              <p>
                This website and its informational content are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. While beel strives to keep all technical specifications and product capabilities accurate and current, we make no implied warranties regarding uninterrupted website availability. To the fullest extent permitted by law, beel shall not be liable for any indirect, incidental, or consequential damages arising from informational use of this website.
              </p>
            </div>

            <div className="legal-block" id="governing-contact">
              <span className="legal-num">06 / UPDATES &amp; CONTACT</span>
              <h2>Updates &amp; Legal Contact</h2>
              <p>
                beel may update these Terms of Service periodically to reflect evolving enterprise offerings or regulatory standards. Continued use of the website constitutes acceptance of the current terms. For contractual or licensing inquiries, contact{' '}
                <a href={`mailto:${contactConfig.email}`} className="tlink">{contactConfig.email}</a> or visit{' '}
                <Link href="/discuss-project" className="tlink">Discuss Project</Link>.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="closing" data-bg="cream">
        <div className="wrap split-grid">
          <div>
            <h2>Ready to formalize your <span className="it">engineering scope?</span></h2>
            <p>Share your requirements and our architects will prepare a clear MSA, SLA, and delivery timeline.</p>
            <div className="hero-actions" style={{ marginTop: '36px' }}>
              <Link href="/discuss-project" className="pill pill-navy"><span>Discuss Your Project</span><span className="ar">→</span></Link>
              <Link href="/privacy" className="pill pill-line"><span>Privacy Policy</span><span className="ar">→</span></Link>
            </div>
          </div>
          <ParticleText text="agree." serif />
        </div>
      </section>
    </>
  );
}

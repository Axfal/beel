import Link from 'next/link';
import ParticleText from '@/components/ParticleText';
import { contactConfig } from '@/lib/seed-data';

export const metadata = {
  title: 'Privacy Policy — beel',
  description: 'Privacy Policy detailing how beel collects, processes, protects, and retains inquiry and client information.'
};

const sections = [
  ['01', 'info-collection', 'Information We Collect'],
  ['02', 'how-we-use', 'How We Use Your Information'],
  ['03', 'storage-security', 'Data Storage & Security Safeguards'],
  ['04', 'data-sharing', 'Third-Party Sharing & Confidentiality'],
  ['05', 'retention-rights', 'Data Retention & Your Rights'],
  ['06', 'contact-privacy', 'Privacy Inquiries']
];

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Legal &amp; Governance</span>
            <h1>Privacy <span className="it">Policy.</span></h1>
            <p className="lead">
              How beel collects, safeguards, and handles information submitted through our digital platforms, project briefs, and enterprise licensing requests.
            </p>
            <div className="hero-actions">
              <Link href="/terms" className="pill pill-line">
                <span>Read Terms of Service</span>
                <span className="ar" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <ParticleText text="privacy." serif />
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
            <div className="legal-block" id="info-collection">
              <span className="legal-num">01 / COLLECTION</span>
              <h2>Information We Collect</h2>
              <p>
                beel operates on a principle of data minimization. When you visit our website, explore our engineering capabilities, or submit an inquiry, we collect only the information you voluntarily provide to us:
              </p>
              <ul>
                <li><strong>Contact &amp; Identity Details:</strong> Full name, work email address, company or organization name, and phone or WhatsApp number.</li>
                <li><strong>Project &amp; Licensing Scope:</strong> Selected engineering capabilities, product licensing interests (such as Pulse POS, Pulse CRM, Pulse ERP, Pulse AI Desk, Pulse HMS, or Pulse Cloud Ops), target timelines, estimated budgets, and technical requirements.</li>
                <li><strong>Technical Telemetry:</strong> Standard server request logs (such as browser type and request timestamps) required solely to ensure platform availability, security, and performance.</li>
              </ul>
            </div>

            <div className="legal-block" id="how-we-use">
              <span className="legal-num">02 / PURPOSE</span>
              <h2>How We Use Your Information</h2>
              <p>
                Any information shared with beel is processed strictly for legitimate business communication and service delivery purposes:
              </p>
              <ul>
                <li>Evaluating architectural feasibility, scoping project milestones, and preparing tailored technical or enterprise licensing proposals.</li>
                <li>Responding to direct inquiries within our standard 4-hour engineering response window.</li>
                <li>Executing mutual Non-Disclosure Agreements (NDAs) and Master Services Agreements when transitioning into an active engagement.</li>
                <li>Maintaining operational security and preventing automated spam or abusive traffic on our inquiry endpoints.</li>
              </ul>
            </div>

            <div className="legal-block" id="storage-security">
              <span className="legal-num">03 / SECURITY</span>
              <h2>Data Storage &amp; Security Safeguards</h2>
              <p>
                We protect submitted inquiry data using industry-standard encryption in transit (TLS/SSL) and encrypted cloud storage with strict role-based access controls. Access to client briefs and contact records is restricted exclusively to senior solutions architects and authorized leadership personnel involved in scoping your request.
              </p>
            </div>

            <div className="legal-block" id="data-sharing">
              <span className="legal-num">04 / CONFIDENTIALITY</span>
              <h2>Third-Party Sharing &amp; Confidentiality</h2>
              <p>
                beel does not sell, rent, trade, or monetize your personal or corporate information. We do not share your project briefs with external marketing networks or third-party brokers. Information is disclosed only if strictly required to comply with applicable legal obligations or with your explicit written authorization.
              </p>
            </div>

            <div className="legal-block" id="retention-rights">
              <span className="legal-num">05 / YOUR RIGHTS</span>
              <h2>Data Retention &amp; Your Rights</h2>
              <p>
                We retain inquiry records only for as long as necessary to fulfill your request, manage ongoing client relationships, or satisfy statutory recordkeeping obligations. At any time, you have the right to:
              </p>
              <ul>
                <li>Request a copy of the inquiry records associated with your email address.</li>
                <li>Request correction of inaccurate contact or company details.</li>
                <li>Request permanent deletion of your submitted project briefs and contact data from our systems.</li>
              </ul>
            </div>

            <div className="legal-block" id="contact-privacy">
              <span className="legal-num">06 / CONTACT</span>
              <h2>Privacy Inquiries</h2>
              <p>
                If you have questions about this Privacy Policy, require a signed Mutual NDA prior to sharing proprietary specifications, or wish to exercise your data rights, please contact our team directly at{' '}
                <a href={`mailto:${contactConfig.email}`} className="tlink">{contactConfig.email}</a> or via{' '}
                <Link href="/contact" className="tlink">our contact page</Link>.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="closing" data-bg="cream">
        <div className="wrap split-grid">
          <div>
            <h2>Need a mutual NDA before <span className="it">sharing specs?</span></h2>
            <p>We execute strict IP protection and mutual confidentiality agreements prior to technical discovery.</p>
            <div className="hero-actions" style={{ marginTop: '36px' }}>
              <Link href="/contact" className="pill pill-navy"><span>Request NDA</span><span className="ar">→</span></Link>
              <Link href="/terms" className="pill pill-line"><span>Terms of Service</span><span className="ar">→</span></Link>
            </div>
          </div>
          <ParticleText text="trust." serif />
        </div>
      </section>
    </>
  );
}

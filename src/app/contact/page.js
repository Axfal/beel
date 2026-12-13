import ParticleText from '@/components/ParticleText';
import ContactForm from '@/components/ContactForm';
import FaqAccordion from '@/components/FaqAccordion';
import { fetchServices, fetchFaqs } from '@/lib/queries';
import { contactConfig } from '@/lib/seed-data';

export const revalidate = 300;
export const metadata = { title: 'Contact — beel' };

export default async function ContactPage() {
  const [services, faqs] = await Promise.all([fetchServices(), fetchFaqs()]);

  return (
    <>
      <section className="page-hero" data-bg="cream">
        <div className="wrap page-hero-grid">
          <div>
            <span className="eyebrow">Direct Engagement // Contact</span>
            <h1>Start your engineering journey. <span className="it ul">Speak to an architect.</span></h1>
            <p className="lead">Tell us what you&apos;re thinking. Whether an enterprise AI platform, cloud architecture overhaul, or bespoke mobile app, our senior technical team responds within 4 hours.</p>
          </div>
          <ParticleText text="<4h" />
        </div>
      </section>

      <section className="section" data-bg="cream2">
        <div className="wrap split-grid" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Direct Architect Access</span>
            <h2 style={{ marginTop: '16px', fontSize: 'clamp(32px,3.8vw,54px)', lineHeight: 0.98 }}>
              Your vision.<br />
              <span className="it">Let&apos;s engineer it together.</span>
            </h2>
            <p style={{ marginTop: '18px', fontSize: '16px', lineHeight: 1.6, color: 'var(--ink-2)' }}>
              A clear brief is the foundation of high-velocity delivery. Share your goals, technology constraints, and milestones directly with our solutions architects.
            </p>

            <div className="fit" style={{ gridTemplateColumns: '1fr', marginTop: '32px' }}>
              <div className="yes">
                <span className="label">Direct Channels</span>
                <ul>
                  <li><strong>Email:</strong> <a href={`mailto:${contactConfig.email}`} className="tlink">{contactConfig.email}</a></li>
                  <li><strong>WhatsApp / Call:</strong> <a href={contactConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="tlink">{contactConfig.phone}</a></li>
                  <li><strong>LinkedIn:</strong> <a href={contactConfig.linkedin} target="_blank" rel="noopener noreferrer" className="tlink">beel Official ↗</a></li>
                  <li><strong>Location:</strong> {contactConfig.location} (Global Delivery)</li>
                </ul>
              </div>
            </div>
          </div>

          <ContactForm services={services} />
        </div>
      </section>

      <section className="section" data-bg="cream">
        <div className="wrap">
          <div className="sec-head">
            <div className="sec-head-copy">
              <span className="eyebrow">Frequent Questions</span>
              <h2>Everything you need to know <span className="it">before we build.</span></h2>
            </div>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
    </>
  );
}

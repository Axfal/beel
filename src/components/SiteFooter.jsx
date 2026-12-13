import Link from 'next/link';
import { contactConfig, seedServices } from '@/lib/seed-data';

export default function SiteFooter({ services = seedServices }) {
  return (
    <footer data-bg="navy">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link href="/" className="brand" aria-label="beel Home">
              <img src="/beel-logo.png" alt="beel" className="brand-logo" />
            </Link>
            <p>We build software for the future. Custom Enterprise Software Systems • AI • Cloud • Automation • Web • Mobile.</p>
          </div>

          <div>
            <h5>Navigation</h5>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/portfolio">Portfolio</Link>
            <Link href="/careers">Careers</Link>
          </div>

          <div>
            <h5>Capabilities</h5>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>
            ))}
          </div>

          <div>
            <h5>Contact</h5>
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>
            <a href={contactConfig.phoneHref}>{contactConfig.phone}</a>
            <a href={contactConfig.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Direct ↗</a>
            <a href={contactConfig.mapLink} target="_blank" rel="noopener noreferrer">{contactConfig.location} ↗</a>
          </div>

          <div>
            <h5>Connect</h5>
            <Link href="/discuss-project">Discuss Project</Link>
            <Link href="/contact">Contact Form</Link>
            <a href={contactConfig.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={contactConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          </div>
        </div>

        <div className="btm">
          <span>© {new Date().getFullYear()} beel. All rights reserved.</span>
          <span>
            <Link href="/privacy" style={{ display: 'inline', marginRight: '18px' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ display: 'inline' }}>Terms of Service</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

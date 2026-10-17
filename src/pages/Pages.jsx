import ProjectCaseStudy from '../components/ProjectCaseStudy';
import {Link, useParams, useLocation} from 'react-router-dom';
import {StudioFilm, TeamSection} from '../components/AgencyStory';
import {
  ArrowUpRight, Heart, Lightbulb, Users, Compass, Check, ArrowLeft,
  Code2, Brain, Cloud, Workflow, Globe, Smartphone, Layers
} from 'lucide-react';
import {
  PageHero, SectionHeading, Reveal, Button, ServiceGrid, TechGrid, 
  Values, ProcessTimeline, FAQAccordion, CTA, ProjectVisual, 
  ProjectCard, TechComposition, VideoShowcase
} from '../components/ui';
import {services, projects, steps} from '../data/content';

export function About() {
  return (
    <>
      <PageHero
        eyebrow="ENGINEERING HERITAGE // ABOUT BEEL"
        title="Software crafted for scale."
        accent="Built for tomorrow."
        text="Like Arbisoft and Cogent Labs, Beel Officials unites deep computer science principles, human-centered UI/UX design, and dedicated client partnership under one roof."
      />

      <section className="section wrap editorial">
        <Reveal side="left">
          <h2>Senior engineers.<br />Thoughtful product architects.</h2>
          <p>
            We build software for the future: Custom Software, AI, Cloud, Automation, Web, Mobile, and Enterprise. 
            Our Lahore-based engineering center partners with high-growth startups and global enterprises across North America, EMEA, and Asia.
          </p>
          <p>
            From the initial architecture whiteboarding to high-concurrency production deployments, we prioritize maintainable code, sub-second latency, and interfaces that elevate your brand.
          </p>
          <div style={{marginTop: '25px'}}>
            <Button to="/discuss-project">
              Discuss Your Architecture
            </Button>
          </div>
        </Reveal>
        <Reveal side="right">
          <TechComposition />
        </Reveal>
      </section>

      {/* Video Studio Film */}
      <section className="section wrap video-section-wrapper">
        <SectionHeading
          eyebrow="STUDIO FILM"
          title={<>Inside Beel Labs.<br />Where ideas become software.</>}
          text="A closer look at our software engineering culture, collaborative code sprints, and client dedication."
        />
        <VideoShowcase />
      </section>

      <section className="section wrap vision-grid">
        <Reveal className="vision-card">
          <Compass />
          <h2>The standard for<br />enterprise engineering.</h2>
          <p>To be the premier software engineering house known for creating software that stands the test of high scale and technological shifts.</p>
        </Reveal>
        <Reveal className="vision-card">
          <Lightbulb />
          <h2>Transform ambition into<br />mission-critical software.</h2>
          <p>Bring artificial intelligence, cloud architecture, and modern UI/UX design together to solve the hardest problems facing modern enterprises.</p>
        </Reveal>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="WHAT GUIDES US" title="The Beel engineering code." />
        <Values />
      </section>

      <TeamSection />

      <section className="section wrap editorial philosophy">
        <Reveal>
          <h2>Make it clear.<br />Make it scalable.<br /><em>Make it last.</em></h2>
        </Reveal>
        <Reveal>
          <p>
            We start from core computer science fundamentals, avoid unnecessary dependencies, and construct resilient systems. UI/UX and backend engineering are treated as equal pillars of excellence.
          </p>
          {[
            'Pristine light-theme & dark-theme UI/UX design systems',
            'Strongly typed, self-documenting codebases with 90%+ coverage',
            'Fault-tolerant distributed architectures & automated failovers',
            'Transparent agile sprints with real-time issue telemetry'
          ].map(t => (
            <p className="check-row" key={t}>
              <Check size={18} /> {t}
            </p>
          ))}
        </Reveal>
      </section>

      <CTA />
    </>
  );
}

export function Services() {
  return (
    <>
      <PageHero
        eyebrow="ENTERPRISE ENGINEERING CAPABILITIES"
        title="We build software for the future."
        accent="Without compromise."
        text="Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise. Designed with elegance, engineered with discipline."
      />

      {/* Services Grid with all 7 pillars */}
      <section className="section wrap">
        <div className="services-headline-banner">
          <div className="banner-eyebrow">
            <span className="live-pulse-dot" />
            <span>FULL LIFECYCLE SOFTWARE ENGINEERING</span>
          </div>
          <h2>
            Custom Software • AI • Cloud • Automation<br />
            Web • Mobile • Enterprise
          </h2>
          <p>
            Whether building next-generation AI workflows or replatforming legacy enterprise infrastructure, 
            our specialized engineering teams deliver with speed and mathematical precision.
          </p>
        </div>
        <ServiceGrid />
      </section>

      {/* Embedded video showcase */}
      <section className="section wrap video-section-wrapper">
        <SectionHeading
          eyebrow="ENGINEERING EXECUTION"
          title={<>Software engineered in motion.<br />Observe our standard.</>}
          text="From architectural discovery to deployment, our senior engineers build systems that operate reliably under real-world loads."
        />
        <VideoShowcase />
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="OUR DELIVERY ROADMAP" title="Clear cadence. Dependable milestones." />
        <ProcessTimeline />
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="TECHNICAL TOOLKIT" title="Built on modern, proven foundations." />
        <TechGrid />
      </section>

      <section className="section wrap">
        <SectionHeading
          eyebrow="END-TO-END CAPABILITY"
          title="From machine learning to mission-critical mobile."
          text="Our multidisciplinary squads integrate frontend design, backend systems, and DevOps automation seamlessly."
        />
        <Values />
      </section>

      <section className="section wrap faq-section">
        <SectionHeading eyebrow="BEFORE WE BUILD" title="Frequently asked questions." />
        <FAQAccordion />
      </section>

      <CTA />
    </>
  );
}

export function ServiceDetail() {
  const {slug} = useParams();
  const s = services.find(x => x.slug === slug);
  if (!s) return <NotFound />;

  return (
    <>
      <PageHero
        eyebrow={`CAPABILITY FOCUS // ${s.shortName || s.name.toUpperCase()}`}
        title={s.name}
        accent="for the future."
        text={s.description}
      />

      <section className="section wrap detail-overview">
        <Reveal>
          <Link className="text-link" to="/services">
            <ArrowLeft size={16} /> All services
          </Link>
          <h2>Architected around<br />your business reality.</h2>
          <p>
            Every {s.name.toLowerCase()} engagement starts by diagnosing your technical constraints, user expectations, and future scaling milestones. We align the technical roadmap with measurable business goals.
          </p>
          <p>
            API contracts, cloud infrastructure, security models, and ongoing maintenance SLAs are agreed upfront before code is written. You get complete transparency throughout.
          </p>
          <div style={{marginTop: '25px', display: 'flex', gap: '12px', flexWrap: 'wrap'}}>
            <Button to="/discuss-project">
              Discuss {s.name} Project
            </Button>
            <Button to="/contact" secondary>
              Speak to an Architect
            </Button>
          </div>
        </Reveal>

        <Reveal className="capabilities-panel">
          <p className="eyebrow">KEY CAPABILITIES</p>
          {s.capabilities.map((t, i) => (
            <div key={t}>
              <span>0{i + 1}</span>
              <h3>{t}</h3>
              <ArrowUpRight size={20} />
            </div>
          ))}
          <div className="service-detail-stat-box">
            <strong>{s.stat || '99.9%'}</strong>
            <span>{s.statLabel || 'Target SLA Benchmark'}</span>
          </div>
        </Reveal>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="THE BEEL ADVANTAGE" title="Immediate velocity. Long-term maintainability." />
        <div className="benefit-grid">
          {[
            ['High Concurrency Architecture', 'Engineered to handle traffic surges and heavy computation without latency spikes.'],
            ['Security & Data Governance', 'Built with bank-grade encryption, role-based access, and automated vulnerability scanning.'],
            ['Extensible Modular Foundation', 'Clean architectural boundaries that allow your engineering team to add features effortlessly.']
          ].map(([h, p]) => (
            <Reveal key={h}>
              <Check />
              <h3>{h}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="DELIVERY METHODOLOGY" title="From brief to zero-downtime launch." />
        <ProcessTimeline />
      </section>

      <section className="section wrap tech-detail">
        <SectionHeading eyebrow="TECHNOLOGY STACK" title="Technologies utilized in this domain." />
        <div className="tags">
          {s.tech.map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <p>Specific frameworks and libraries are tailored to your architecture constraints during technical discovery.</p>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="COMPLEMENTARY DOMAINS" title="Explore more capabilities." />
        <ServiceGrid items={services.filter(x => x.slug !== slug).slice(0, 3)} />
      </section>

      <CTA />
    </>
  );
}

export function ProjectDetail() {
  const {slug} = useParams();
  const p = projects.find(x => x.slug === slug);
  if (!p) return <NotFound />;
  
  // Use rich ProjectCaseStudy for all showcase projects
  return <ProjectCaseStudy project={p} />;
}

export function Technologies() {
  return (
    <>
      <PageHero
        eyebrow="ENGINEERING STACK & INFRASTRUCTURE"
        title="Modern foundations."
        accent="Built for scale."
        text="A company's tech stack should be a competitive moat. We choose languages, databases, and cloud services that balance maximum throughput with maintainability."
      />

      <section className="section wrap">
        <TechGrid />
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="BEYOND THE STACK" title="Architecture is an enduring advantage." />
        <div className="architecture-grid">
          {[
            ['01', 'Decoupled Microservices', 'Autonomous services with clean API contracts make teams fast and systems resilient.'],
            ['02', 'Zero-Trust Security by Default', 'Mutual TLS, encrypted payloads, and strict role permissions embedded in the baseline.'],
            ['03', 'Sub-Second Edge Latency', 'Global CDNs, smart caching, and asset optimization for instantaneous load times.'],
            ['04', 'Automated CI/CD & Testing', 'Containerized continuous integration pipelines with automated regression and stress testing.']
          ].map(([n, h, t]) => (
            <Reveal key={n} className="architecture-card">
              <span>{n}</span>
              <h3>{h}</h3>
              <p>{t}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}

export function Careers() {
  return (
    <>
      <PageHero
        eyebrow="BUILD THE FUTURE WITH US"
        title="Curious minds."
        accent="Exceptional craft."
        text="Like Arbisoft and Cogent Labs, we believe great software starts with curious engineers, high autonomy, and pride in clean code."
      />

      <section className="section wrap">
        <SectionHeading
          eyebrow="OUR CULTURE"
          title="Where craft meets intellectual honesty."
          text="We cultivate an environment of technical excellence, continuous mentorship, and impactful engineering challenges."
        />
        <div className="benefit-grid">
          {[
            [Lightbulb, 'Intellectual Curiosity', 'We dive deep into system internals, explore emerging AI models, and never settle for surface fixes.'],
            [Users, 'Radical Collaboration', 'Senior architects pair program with promising talent. No egos, just uncompromising pride in the work.'],
            [Heart, 'Obsession with Quality', 'We care about the microsecond of latency, the pixel of padding, and the clarity of every commit message.']
          ].map(([Icon, h, p]) => (
            <Reveal key={h}>
              <Icon />
              <h3>{h}</h3>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <SectionHeading eyebrow="CURRENT OPPORTUNITIES" title="Join Beel Labs." />
        <Reveal className="career-empty">
          <span className="status-pill">
            <span /> ROLLING APPLICATIONS FOR SENIOR ENGINEERS
          </span>
          <h3>Looking for senior backend, AI, and mobile specialists.</h3>
          <p>
            We are always excited to connect with exceptional engineers experienced in Go, Python, React, Flutter, and distributed cloud infrastructure.
          </p>
          <Button to="/contact" secondary>
            Send Your Portfolio & GitHub
          </Button>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}

export function Legal() {
  const privacy = useLocation().pathname === '/privacy';
  return (
    <>
      <PageHero
        eyebrow="COMPANY LEGAL INFORMATION"
        title={privacy ? 'Privacy Policy' : 'Terms & Conditions'}
        text="Information regarding website usage, data protection, and project engagements."
      />
      <section className="section wrap legal-copy">
        {privacy ? (
          <>
            <h2>Information Collection & Processing</h2>
            <p>
              When you submit a project inquiry or use our &ldquo;Discuss Project&rdquo; brief builder, your submitted information (name, company, email, phone number, architectural scope, and project vision) is securely transmitted via FormSubmit to our senior technical team at anfal.dev.12@gmail.com. We use this strictly to evaluate technical requirements, prepare architectural proposals, and respond to your inquiry. We do not sell or monetize client information.
            </p>
            <h2>Security & Confidentiality</h2>
            <p>
              Beel Officials executes mutual Non-Disclosure Agreements (NDAs) prior to in-depth technical architecture reviews and client code access. All customer communications are treated with strict enterprise confidentiality.
            </p>
            <h2>Cookies & Analytics</h2>
            <p>
              We utilize essential browser storage solely to preserve theme settings and interface session states. No invasive third-party ad trackers are embedded on this website.
            </p>
          </>
        ) : (
          <>
            <h2>Engagement Agreements</h2>
            <p>
              The content and interface mockups displayed on this website represent Beel Officials&rsquo; technical capabilities and illustrative software designs. Formal development sprints, deliverables, Intellectual Property assignments, and SLA guarantees are governed by separate Master Services Agreements (MSA) and Statements of Work (SOW) executed between Beel Officials and the client.
            </p>
            <h2>Intellectual Property</h2>
            <p>
              All proprietary logos, branding, trademarks, code architectures, and content remain the intellectual property of Beel Officials and its respective licensors.
            </p>
          </>
        )}
        <Button to="/contact">Contact Our Team</Button>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <section className="not-found wrap">
      <div className="error-number">
        404<span>/</span>
      </div>
      <p className="eyebrow">SYSTEM ANOMALY</p>
      <h1>This page route is still<br />in development.</h1>
      <p>Let&rsquo;s get you back to our core platform.</p>
      <Button to="/">Return to Home</Button>
    </section>
  );
}

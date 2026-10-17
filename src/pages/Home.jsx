import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowDown, ArrowUpRight, ShieldCheck, Braces, Orbit, 
  Cpu, Terminal, CheckCircle2, Play, Pause, Volume2, VolumeX
} from 'lucide-react';
import {useReducedMotion} from 'motion/react';
import {
  Button, Reveal, SectionHeading, ServiceGrid, ProjectCard, 
  TechGrid, ProcessTimeline, FAQAccordion, CTA, TechComposition, 
  Values, TextMarquee, VideoShowcase
} from '../components/ui';
import {projects} from '../data/content';
import ClientExperience from '../components/ClientExperience';

function VideoHero() {
  const reduced = useReducedMotion();
  const root = useRef();
  const video = useRef();
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (reduced || navigator.connection?.saveData) return;
    video.current.src = '/hero-motion.mp4';
    video.current.play().catch(() => {});
  }, [reduced]);

  const toggleHeroPlay = () => {
    if (!video.current) return;
    if (video.current.paused) {
      video.current.play();
      setIsPlaying(true);
    } else {
      video.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      className="hero"
      ref={root}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse' || reduced) return;
        const r = root.current.getBoundingClientRect();
        root.current.style.setProperty('--pointer-x', `${(e.clientX - r.left - r.width / 2) / 60}px`);
        root.current.style.setProperty('--pointer-y', `${(e.clientY - r.top - r.height / 2) / 60}px`);
      }}
      onPointerLeave={() => {
        root.current.style.setProperty('--pointer-x', '0px');
        root.current.style.setProperty('--pointer-y', '0px');
      }}
    >
      <video
        ref={video}
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        poster="/hero-poster.webp"
        preload="metadata"
        aria-hidden="true"
      />
      <div className="hero-overlay" />
      <div className="hero-grid" />

      <div className="wrap hero-container">
        <div className="hero-inner">
          <Reveal side="left" className="hero-copy">
            <div className="hero-badge-row">
              <span className="hero-badge">
                <span className="pulsing-emerald-dot" />
                SOFTWARE DEVELOPMENT & DIGITAL INNOVATION
              </span>
              <span className="hero-status-tag">
                <span className="pulsing-emerald-dot" />
                BEEL LABS // SYSTEM OPERATIONAL
              </span>
            </div>

            <h1>
              We build software<br />
              for the <em>future.</em>
            </h1>

            <div className="hero-pillar-strip">
              <span>Custom Software</span>
              <span className="dot-sep">•</span>
              <span>AI</span>
              <span className="dot-sep">•</span>
              <span>Cloud</span>
              <span className="dot-sep">•</span>
              <span>Automation</span>
              <span className="dot-sep">•</span>
              <span>Web</span>
              <span className="dot-sep">•</span>
              <span>Mobile</span>
              <span className="dot-sep">•</span>
              <span>Enterprise</span>
            </div>

            <p className="hero-description">
              From strategic architecture to mission-critical production platforms. 
              We partner with visionary enterprises to design and build high-throughput software, 
              intelligent AI models, and fluid mobile applications.
            </p>

            <div className="button-row hero-buttons">
              <Button to="/discuss-project" className="hero-primary-cta">
                Discuss Your Project
              </Button>
              <Button to="/portfolio" secondary>
                Explore Portfolio
              </Button>
            </div>

            <div className="hero-meta-stats">
              <div className="hero-meta-item">
                <strong>99.99%</strong>
                <span>Target Cloud Uptime</span>
              </div>
              <div className="hero-meta-divider" />
              <div className="hero-meta-item">
                <strong>40+</strong>
                <span>Systems Deployed</span>
              </div>
              <div className="hero-meta-divider" />
              <div className="hero-meta-item">
                <strong>10x</strong>
                <span>Automation Velocity</span>
              </div>
            </div>
          </Reveal>

          <Reveal side="right" className="hero-visual">
            <TechComposition />
          </Reveal>
        </div>

        <div className="hero-bottom">
          <div className="hero-video-toggle-container">
            <button 
              type="button" 
              onClick={toggleHeroPlay} 
              className="hero-video-btn"
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>{isPlaying ? 'MOTION ACTIVE' : 'MOTION PAUSED'}</span>
            </button>
          </div>

          <a
            href="#capabilities"
            onClick={e => {
              e.preventDefault();
              const target = document.getElementById('capabilities');
              if (window.__beelLenis) {
                window.__beelLenis.scrollTo(target);
              } else {
                target.scrollIntoView({behavior: reduced ? 'instant' : 'smooth'});
              }
            }}
            className="hero-scroll-link"
          >
            DISCOVER CAPABILITIES <ArrowDown size={14} />
          </a>

          <span className="hero-location-tag">
            LAHORE, PAKISTAN • GLOBAL DELIVERY ↗
          </span>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <VideoHero />

      {/* Capability ticker */}
      <div className="capability-strip">
        <div className="wrap">
          <span><span className="pulsing-emerald-dot" /> WE BUILD SOFTWARE FOR THE FUTURE</span>
          <span><Braces size={17} /> CUSTOM SOFTWARE & AI</span>
          <span><Orbit size={17} /> CLOUD & AUTOMATION</span>
          <span><ShieldCheck size={17} /> WEB • MOBILE • ENTERPRISE</span>
        </div>
      </div>

      <TextMarquee />

      {/* Meet Beel / Engineering Philosophy */}
      <section id="capabilities" className="section wrap intro-section">
        <Reveal side="left" className="intro-content">
          <div className="eyebrow intro-eyebrow">
            <span className="pulsing-emerald-dot" />
            ENGINEERING EXCELLENCE // RESILIENT SCALE
          </div>
          <h2>
            Architected for scale.<br />
            Engineered for <em>tomorrow.</em>
          </h2>
          <p>
            Like Arbisoft and Cogent Labs, Beel brings uncompromising technical rigor 
            and modern UI/UX design to every project. We build bespoke software, 
            intelligent AI workflows, and resilient cloud infrastructures that give 
            growing businesses a distinct unfair advantage.
          </p>

          <div className="intro-pillars-badges">
            <div className="intro-spec-pill">
              <span className="spec-dot" />
              <span>Distributed Microservices</span>
            </div>
            <div className="intro-spec-pill">
              <span className="spec-dot" />
              <span>Multi-Region Cloud</span>
            </div>
            <div className="intro-spec-pill">
              <span className="spec-dot" />
              <span>Autonomous AI Pipelines</span>
            </div>
          </div>

          <div className="button-row" style={{marginTop: '28px'}}>
            <Button to="/about">
              Discover Our Story
            </Button>
            <Button to="/discuss-project" secondary>
              Discuss Your Project
            </Button>
          </div>
        </Reveal>

        <Reveal side="right" className="intro-visual modern-arch-showcase">
          <div className="arch-visual-media">
            <img 
              src="/architecture-system.jpg" 
              alt="Beel Enterprise System Architecture - Multi-Tier Distributed Cloud and AI Inference Engine" 
              className="architecture-showcase-img"
              loading="lazy"
            />
            <div className="arch-visual-overlay" />
          </div>

          <div className="arch-top-bar">
            <span className="visual-kicker">
              <span className="pulsing-emerald-dot" />
              ENTERPRISE SYSTEM ARCHITECTURE
            </span>
            <span className="arch-telemetry-tag">TIER-4 ACTIVE</span>
          </div>

          <div className="vision-chip modern-arch-chip">
            <span className="pulsing-emerald-dot" />
            <span>Custom Software • AI • Cloud • Automation</span>
          </div>

          <div className="arch-bottom-bar">
            <span className="visual-footer">HIGH CONCURRENCY // ZERO COMPROMISE</span>
            <span className="arch-uptime-metric">99.99% FAULT ISOLATION</span>
          </div>
        </Reveal>
      </section>

      {/* Video Showcase Section */}
      <section className="section wrap video-section-wrapper">
        <SectionHeading
          eyebrow="ENGINEERING IN MOTION"
          title={<>Behind the code.<br />Craftsmanship in every commit.</>}
          text="Take an inside look at how Beel brings strategy, human-centered UI/UX design, and resilient engineering together."
          action={['About Beel', '/about']}
        />
        <VideoShowcase />
      </section>

      {/* Services Section */}
      <section className="section wrap services-section-wrapper">
        <SectionHeading
          eyebrow="WHAT WE DO"
          title={<>We build software for the future.<br />Custom Software • AI • Cloud • Automation</>}
          text="From intelligent machine learning systems to mission-critical mobile and enterprise applications."
          action={['Explore all services', '/services']}
        />
        <ServiceGrid />
      </section>

      {/* Selected Portfolio Section - featuring light-theme UI mockups */}
      <section className="section wrap portfolio-section-wrapper">
        <SectionHeading
          eyebrow="SELECTED PORTFOLIO"
          title={<>Pristine UI/UX design.<br />Tested engineering.</>}
          text="A curated selection of our mobile apps and web platforms, presented with clean light-theme UI UX mockups."
          action={['Full portfolio', '/portfolio']}
        />
        <div className="project-grid">
          {projects.slice(0, 4).map(p => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section wrap process-section">
        <SectionHeading
          eyebrow="HOW WE DELIVER"
          title={<>From architectural blueprint<br />to zero-downtime release.</>}
          text="An agile, transparent engineering cadence designed for speed, clarity, and dependable milestones."
        />
        <ProcessTimeline />
      </section>

      {/* The Beel Approach / Values */}
      <section className="section wrap">
        <SectionHeading
          eyebrow="THE BEEL STANDARD"
          title={<>Engineering integrity.<br />Measured business outcomes.</>}
        />
        <Values />
      </section>

      {/* Tech Stack Matrix */}
      <section className="section wrap">
        <SectionHeading
          eyebrow="TECHNOLOGY FOUNDATION"
          title="Powered by modern engineering stacks."
          text="From distributed Python & Go backends to fluid React & Flutter interfaces."
          action={['Technical stack', '/technologies']}
        />
        <TechGrid />
      </section>

      {/* Client Trust & Experience */}
      <ClientExperience />

      {/* FAQs */}
      <section className="section wrap faq-section">
        <SectionHeading
          eyebrow="FREQUENT QUESTIONS"
          title={<>Everything you need to know<br />before we build.</>}
        />
        <FAQAccordion />
      </section>

      {/* Call to action */}
      <CTA />
    </>
  );
}

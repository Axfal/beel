import {useEffect, useRef, useState} from 'react';
import {Link} from 'react-router-dom';
import {useReducedMotion} from 'motion/react';
import {useScrollReveal} from '../hooks/useScrollReveal';
import {
  ArrowUpRight, ArrowRight, Plus, Minus, Globe, Smartphone, Code2, 
  Figma, ShoppingBag, Workflow, Check, Terminal, Layers, Command,
  Brain, Cloud, Play, Pause, Volume2, VolumeX, Monitor, Cpu
} from 'lucide-react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {services, projects, steps, faqs, stacks} from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function Logo({large = false}) {
  return (
    <span className={`brand-logo ${large ? 'large' : ''}`}>
      <img src="/beel-original.jpeg" alt="Beel Officials" width="64" height="64" />
    </span>
  );
}

export function TextMarquee() {
  const pillars = [
    'Custom Software',
    'Artificial Intelligence',
    'Cloud Architecture',
    'Intelligent Automation',
    'Web Engineering',
    'Mobile Applications',
    'Enterprise Systems'
  ];
  return (
    <section className="capabilities-ribbon" aria-label="Core Engineering Capabilities">
      <div className="wrap">
        <div className="capabilities-ribbon-bar">
          <span className="ribbon-tag-label">
            <span className="pulsing-emerald-dot" />
            CORE PILLARS
          </span>
          <div className="ribbon-pills-list">
            {pillars.map((pillar, idx) => (
              <span key={pillar} className="ribbon-pillar-token">
                <span className="pillar-index">0{idx + 1}</span>
                <span className="pillar-title">{pillar}</span>
                {idx < pillars.length - 1 && <span className="pillar-sep">•</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Button({to, children, secondary = false, className = ''}) {
  const ref = useRef();
  const reduced = useReducedMotion();
  return (
    <Link
      ref={ref}
      onPointerMove={e => {
        if (reduced || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        gsap.to(ref.current, {
          x: (e.clientX - r.left - r.width / 2) * 0.08,
          y: (e.clientY - r.top - r.height / 2) * 0.1,
          duration: 0.25
        });
      }}
      onPointerLeave={() => gsap.to(ref.current, {x: 0, y: 0, duration: 0.3})}
      to={to}
      className={`button ${secondary ? 'secondary' : ''} ${className}`}
    >
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}

export function Reveal({children, side = 'auto', className = '', delay = 0}) {
  const ref = useScrollReveal(side, delay);
  return <div ref={ref} className={`scroll-reveal ${className}`.trim()}>{children}</div>;
}

export function SectionHeading({eyebrow, title, text, action, side = 'left'}) {
  return (
    <Reveal side={side} className="section-heading">
      <div>
        <h2>{title}</h2>
        {text && <p className="section-copy">{text}</p>}
      </div>
      {action && (
        <Link className="text-link" to={action[1]}>
          {action[0]}
          <ArrowUpRight size={18} />
        </Link>
      )}
    </Reveal>
  );
}

export function PageHero({eyebrow, title, accent, text}) {
  return (
    <section className="page-hero wrap">
      <Reveal side="left">
        <h1>
          {title} {accent && <em>{accent}</em>}
        </h1>
        <p>{text}</p>
      </Reveal>
      <div className="hero-index-pill">
        BEEL // SOFTWARE FOR THE FUTURE
      </div>
    </section>
  );
}

const icons = {
  Globe,
  Smartphone,
  Code2,
  Figma,
  ShoppingBag,
  Workflow,
  Brain,
  Cloud,
  Layers,
  Cpu
};

export function ServiceGrid({items = services}) {
  return (
    <div className="service-grid">
      {items.map((s, i) => {
        const Icon = icons[s.icon] || Code2;
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.07}>
            <Link className="service-card" to={`/services/${s.slug}`}>
              <div className="service-top">
                <div className="service-icon-box">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <div className="service-meta-stat">
                  <span className="service-stat-num">{s.stat || `0${i + 1}`}</span>
                  <span className="service-stat-lbl">{s.statLabel || 'Engineering'}</span>
                </div>
              </div>

              <h3>{s.name}</h3>
              <p className="service-tagline-text">{s.tagline || s.description}</p>
              
              <div className="service-capabilities-mini">
                {s.capabilities && s.capabilities.slice(0, 2).map(c => (
                  <span key={c} className="mini-cap-pill">
                    <Check size={11} /> {c}
                  </span>
                ))}
              </div>

              <div className="service-bottom">
                <span>Explore Architecture</span>
                <ArrowUpRight size={18} />
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}

/**
 * High-definition project presentation with light-theme UI mockups inside
 * clean desktop browser chrome or mobile bezel frames.
 */
export function ProjectVisual({project: p}) {
  const isMobile = p.category === 'Mobile Apps' || (p.tags && p.tags.some(t => /mobile|ios|android/i.test(t)));

  if (p.image) {
    return (
      <div className={`project-art project-art-enhanced ${p.color || ''}`}>
        {/* Device Chrome Header */}
        <div className="browser-chrome-header">
          <div className="window-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <div className="chrome-url-bar">
            <span className="lock-icon">🔒</span>
            <span>beel.tech/portfolio/{p.slug}</span>
          </div>
          <span className="light-mode-badge">LIGHT THEME UI/UX</span>
        </div>

        {/* Crisp Light-Theme UI Showcase Display */}
        <div className="project-screen-viewport">
          <img
            src={p.image}
            width={p.imageWidth || 1920}
            height={p.imageHeight || 1080}
            loading="lazy"
            alt={`${p.name} — Light-theme ${p.platform} user interface showcase.`}
            className="project-display-image"
          />
          <div className="screen-glass-glare" />
        </div>

        <div className="project-caption-overlay">
          <span className="platform-pill">{p.platform}</span>
          <span className="zoom-indicator">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    );
  }

  // Fallback CSS Mockup with light theme styling
  return (
    <div className={`project-art ${p.color} ${p.type}`} aria-label={`${p.name} demonstration interface preview`}>
      <span className="art-word">{p.name.toLowerCase()}<span>®</span></span>
      <div className="light-theme-tag-pill">LIGHT THEME UI</div>
      <div className="dashboard-preview light-dashboard-frame">
        <aside>
          <b>◈ {p.name.toLowerCase()}</b>
          <span>Overview</span>
          <span>Analytics</span>
          <span>Models</span>
        </aside>
        <div className="dash-body">
          <div className="dash-head">
            <b>{p.name} System Telemetry</b>
            <span>↗</span>
          </div>
          <div className="dash-metrics">
            {['Throughput', 'Accuracy', 'Latency'].map((t, i) => (
              <div key={t}>
                <small>{t}</small>
                <b>{['99.98% OK', '98.4%', '42ms'][i]}</b>
                <span className="tiny-line" />
              </div>
            ))}
          </div>
          <div className="dash-chart">
            <small>Active Pipeline Flow</small>
            <div className="bars">
              {[45, 68, 52, 85, 70, 94, 82, 75, 90, 65, 98, 88].map((v, i) => (
                <i key={i} style={{height: `${v}%`}} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="art-label">LIGHT UI/UX CONCEPT</span>
    </div>
  );
}

export function ProjectCard({project}) {
  return (
    <Reveal>
      <Link to={`/portfolio/${project.slug}`} className="project-card">
        <ProjectVisual project={project} />
        <div className="project-info">
          <div>
            <div className="project-meta-row">
              <span className="project-category-badge">{project.category}</span>
              <span className="project-industry-bullet">• {project.industry}</span>
            </div>
            <h3>
              {project.name}
              <span className="project-subtitle-text"> · {project.subtitle}</span>
            </h3>
          </div>
          <span className="round-arrow">
            <ArrowUpRight size={22} />
          </span>
        </div>
        <div className="tags">
          {project.tags.map(t => (
            <span key={t} className="project-tag-pill">{t}</span>
          ))}
        </div>
      </Link>
    </Reveal>
  );
}

/**
 * Interactive Engineering Video Reel component
 */
export function VideoShowcase() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <div className="video-showcase-container">
      <div className="video-viewport">
        <video
          ref={videoRef}
          src="/studio-film.mp4"
          poster="/studio-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          className="showcase-video-elem"
        />
        <div className="video-mesh-overlay" />
        
        {/* Interactive Controls Overlay */}
        <div className="video-controls-overlay">
          <div className="video-badge-top">
            <span className="rec-dot" />
            <span>BEEL OFFICIALS // ENGINEERING IN MOTION</span>
          </div>

          <div className="video-actions-bottom">
            <div className="video-playback-buttons">
              <button 
                type="button" 
                onClick={togglePlay} 
                className="video-control-btn"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              </button>
              <button 
                type="button" 
                onClick={toggleMute} 
                className="video-control-btn"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              </button>
            </div>

            <div className="video-telemetry-text">
              <strong>We build software for the future.</strong>
              <span>Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TechGrid() {
  return (
    <div className="tech-groups">
      {Object.entries(stacks).map(([name, list]) => (
        <Reveal key={name} className="tech-group">
          <p className="eyebrow">{name}</p>
          <div>
            {list.map(t => (
              <span className="tech-token" key={t}>
                <span className="tech-symbol">
                  {t === 'React' ? '⚛' : 
                   t === 'TypeScript' ? 'TS' : 
                   t === 'Python' ? 'Py' : 
                   t === 'AWS' ? '☁' : 
                   t === 'Flutter' ? '⌁' : 
                   t === 'Figma' ? '◈' : 
                   t.slice(0, 2)}
                </span>
                {t}
                <ArrowUpRight size={14} />
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessTimeline() {
  const root = useRef();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.process-line',
        {scaleY: 0},
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true
          }
        }
      );
      gsap.utils.toArray('.process-step').forEach(el =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 65%',
          onEnter: () => el.classList.add('active'),
          onLeaveBack: () => el.classList.remove('active')
        })
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={root} className="process">
      <div className="process-line" />
      {steps.map(([name, text], i) => (
        <Reveal key={name} className={`process-step ${i === 0 ? 'active' : ''}`}>
          <span className="step-number">0{i + 1}</span>
          <div>
            <h3>{name}</h3>
            <p>{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function FAQAccordion() {
  const [open, setOpen] = useState(0);
  return (
    <Reveal side="right" className="faq-list">
      {faqs.map(([q, a], i) => (
        <div key={q} className={`faq-item ${open === i ? 'open' : ''}`}>
          <h3>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
            >
              <span className="faq-no">0{i + 1}</span>
              {q}
              {open === i ? <Minus size={19} /> : <Plus size={19} />}
            </button>
          </h3>
          <div className="faq-answer" id={`faq-${i}`} hidden={open !== i}>
            <p>{a}</p>
          </div>
        </div>
      ))}
    </Reveal>
  );
}

export function CTA() {
  return (
    <section className="cta wrap" id="discuss-cta">
      <div className="cta-grid-container">
        <div className="cta-content-col">
          <Reveal side="left">
            <div className="cta-status-badge">
              <span className="status-indicator-dot pulsing" />
              <span>WORLD-CLASS ENGINEERING • DELIVERED ON TIME</span>
            </div>

            <h2 className="cta-headline">
              Have an ambitious product?<br />
              Let's build something<br />
              <em>extraordinary.</em>
            </h2>

            <p className="cta-mission-desc">
              We engineer scalable software architectures, high-performance web platforms, intelligent AI models, and robust enterprise systems tailored to accelerate your market leadership.
            </p>

            <div className="cta-capability-tags">
              <span>Custom Software</span>
              <span className="tag-dot">•</span>
              <span>AI & ML</span>
              <span className="tag-dot">•</span>
              <span>Cloud Architecture</span>
              <span className="tag-dot">•</span>
              <span>Process Automation</span>
              <span className="tag-dot">•</span>
              <span>Web & Mobile</span>
              <span className="tag-dot">•</span>
              <span>Enterprise ERP</span>
            </div>

            <div className="cta-actions-row">
              <Button to="/discuss-project" className="cta-primary-btn">
                Discuss Project
              </Button>
              <Button to="/contact" secondary className="cta-secondary-btn">
                Contact Our Engineers
              </Button>
            </div>

            <div className="cta-assurance-bar">
              <div className="cta-assurance-item">
                <Check size={13} className="assurance-icon" />
                <span>99.99% Target SLA</span>
              </div>
              <div className="cta-assurance-item">
                <Check size={13} className="assurance-icon" />
                <span>Zero Technical Debt</span>
              </div>
              <div className="cta-assurance-item">
                <Check size={13} className="assurance-icon" />
                <span>Dedicated Agile Squads</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="cta-visual-col">
          <Reveal side="right" delay={0.12}>
            <div className="cta-artwork-card">
              <div className="cta-ambient-glow" aria-hidden="true" />
              
              {/* Holographic Header Bar */}
              <div className="cta-card-header">
                <div className="cta-header-left">
                  <span className="card-dot red" />
                  <span className="card-dot yellow" />
                  <span className="card-dot green" />
                  <span className="card-header-title">core-architecture.sys</span>
                </div>
                <div className="cta-header-status">
                  <span className="pulsing-emerald-dot" />
                  <span>ONLINE</span>
                </div>
              </div>

              {/* Custom 3D Architecture Visual */}
              <div className="cta-image-wrapper">
                <img 
                  src="/cta-future.jpg" 
                  alt="Beel Enterprise Digital Architecture Core" 
                  className="cta-artwork-img"
                  loading="lazy"
                  width="1280"
                  height="720"
                />
                <div className="cta-image-overlay" />
              </div>

              {/* Floating Architectural Badge */}
              <div className="cta-floating-badge top-right">
                <Cpu size={14} className="floating-badge-icon" />
                <div>
                  <strong>Enterprise Ready</strong>
                  <small>Kubernetes • Microservices</small>
                </div>
              </div>

              {/* Floating Telemetry Badge */}
              <div className="cta-floating-badge bottom-left">
                <Layers size={14} className="floating-badge-icon" />
                <div>
                  <strong>Full-Stack Resilience</strong>
                  <small>Reactive • Scalable • Secure</small>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="cta-orbit" aria-hidden="true" />
    </section>
  );
}

export function TechComposition() {
  return (
    <div className="tech-composition">
      <div className="orbital orbital-one" />
      <div className="orbital orbital-two" />
      <div className="orb-glow" />
      <div className="code-card">
        <div className="window-bar">
          <span><i /><i /><i /></span>
          <small>beel-architecture.ts</small>
          <Code2 size={14} />
        </div>
        <div className="code-body">
          <p><span>01</span><i>import</i> {'{'} Future {'}'} <i>from</i> <em>"@beel/core"</em>;</p>
          <p><span>02</span>&nbsp;</p>
          <p><span>03</span><i>const</i> enterprise = <i>await</i> Future.engineer({'{'}</p>
          <p><span>04</span>&nbsp; domains: [<em>"Custom Software"</em>, <em>"AI"</em>, <em>"Cloud"</em>],</p>
          <p><span>05</span>&nbsp; platforms: [<em>"Web"</em>, <em>"Mobile"</em>, <em>"Enterprise"</em>],</p>
          <p><span>06</span>&nbsp; performance: <i>Infinity</i></p>
          <p><span>07</span>{'}'});</p>
          <p><span>08</span>&nbsp;</p>
          <p><span>09</span><i>export default</i> <b>deployNextGen</b>(enterprise);</p>
        </div>
        <div className="code-status">
          <span>● Systems Operational</span>
          <span>TypeScript 5.8 • ESM</span>
        </div>
      </div>
      <div className="floating-tech react-tech">⚛ <span>React / Next</span></div>
      <div className="floating-tech js-tech"><b>AI</b><span>LLM / Neural</span></div>
      <div className="floating-tech node-tech"><Cloud size={20} /><span>Kubernetes</span></div>
      <div className="deploy-card">
        <span className="deploy-icon"><Check size={18} /></span>
        <div>
          <b>Built for What's Next</b>
          <span>Enterprise Cloud Deploy</span>
        </div>
        <span className="deploy-bars">▂▃▅▆▇</span>
      </div>
      <span className="composition-caption">STRATEGY → DESIGN → ENGINEERING → RESILIENCE</span>
    </div>
  );
}

export function Values() {
  return (
    <div className="bento-grid">
      <Reveal className="bento bento-wide">
        <h3>Architectural rigor.<br />Real-world resilience.</h3>
        <p>Like Arbisoft and Cogent Labs, we engineer systems that handle enterprise concurrency without breaking a sweat.</p>
        <div className="bento-circles">
          <span>YOU</span>
          <span>BEEL</span>
        </div>
      </Reveal>

      {[
        [Brain, 'AI-Augmented Architecture', 'Applied machine learning pipelines, LLM agents, and automated data extraction.'],
        [Cloud, 'Cloud-Native Resilience', 'Kubernetes multi-region failovers, sub-second edge routing, and automated scaling.'],
        [Code2, 'Craft in Every Commit', 'Clean architecture, strict typing, modular microservices, and 90%+ test coverage.'],
        [Workflow, 'Continuous Partnership', 'Dedicated agile engineering sprints, 24/7 telemetry monitoring, and SLA backing.']
      ].map(([Icon, title, text]) => (
        <Reveal key={title} className="bento">
          <Icon size={27} strokeWidth={1.3} />
          <h3>{title}</h3>
          <p>{text}</p>
        </Reveal>
      ))}

      <Reveal className="bento bento-wide tech-bento">
        <Terminal size={26} />
        <h3>Software for the future.<br />Delivered today.</h3>
        <p>Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise.</p>
        <div className="tags">
          <span>Go / Node</span>
          <span>Python AI</span>
          <span>React</span>
          <span>Flutter</span>
        </div>
      </Reveal>
    </div>
  );
}

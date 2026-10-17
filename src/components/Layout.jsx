import {useEffect, useRef, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {motion, useReducedMotion, AnimatePresence} from 'motion/react';
import {Menu, X, ArrowUp, ArrowUpRight, Linkedin, Instagram, MessageCircle, Mail, Phone, MapPin} from 'lucide-react';
import Lenis from 'lenis';
import {Logo, Button} from './ui';
import {navigation, services, contactConfig} from '../data/content';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const panel = useRef();
  const trigger = useRef();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1200px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 25);
    window.addEventListener('scroll', fn, {passive: true});
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__beelLenis?.stop();
    const links = panel.current.querySelectorAll('a,button');
    links[0]?.focus();
    const handle = e => {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
      if (e.key === 'Tab') {
        const first = links[0], last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handle);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.__beelLenis?.start();
      document.removeEventListener('keydown', handle);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <Link to="/" className="brand" aria-label="Beel Officials Home">
          <Logo />
          <span>
            beel
            <span className="brand-sub">OFFICIALS</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="desktop-nav">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/portfolio">Portfolio</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        <div className="nav-actions">
          <Button to="/discuss-project" className="nav-cta discuss-nav-button">
            Discuss Project
          </Button>
          
          <button
            ref={trigger}
            className="icon-button menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.25}}
            className="mobile-menu"
            data-lenis-prevent="true"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            ref={panel}
          >
            <div className="mobile-menu-header">
              <Link to="/" className="brand" onClick={() => setOpen(false)}>
                <Logo />
                <span>beel<span className="brand-sub">OFFICIALS</span></span>
              </Link>
              <button
                className="icon-button close-menu-btn"
                aria-label="Close navigation menu"
                onClick={() => { setOpen(false); trigger.current?.focus(); }}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="mobile-nav-links">
              {navigation.map(([name, to], i) => (
                <NavLink 
                  key={to} 
                  to={to} 
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                >
                  <span className="nav-counter">0{i + 1}</span>
                  <span className="nav-title">{name}</span>
                  <ArrowUpRight size={18} />
                </NavLink>
              ))}
            </nav>

            <div className="mobile-menu-footer">
              <Button to="/discuss-project" className="mobile-cta-btn" onClick={() => setOpen(false)}>
                Start Project Discussion
              </Button>
              <p className="mobile-tagline">
                We build software for the future.<br />
                Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Simple, elegant route progress indicator that replaces the intrusive curtain loader.
 * Emits a smooth emerald laser beam across the top of the viewport on route switches.
 */
export function IntroLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`simple-loading-bar ${loading ? 'active' : 'done'}`} role="progressbar" aria-hidden={!loading}>
      <div className="loading-bar-inner" />
      <div className="loading-glow" />
    </div>
  );
}

/**
 * Bespoke aerodynamic cybernetic upward vector icon.
 */
export function UpwardMoveIcon({ className = '' }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`upward-custom-svg ${className}`}
      aria-hidden="true"
    >
      {/* Precision kinetic launch ground bars */}
      <line x1="6" y1="19.5" x2="18" y2="19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.45" />
      <line x1="8.5" y1="21.5" x2="15.5" y2="21.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.25" />
      {/* Dynamic central shaft */}
      <path d="M12 5V16.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Swept-wing aerodynamic arrow head */}
      <path d="M5.5 11.5L12 5L18.5 11.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Micro supersonic apex chevron */}
      <path d="M8.5 8L12 4.5L15.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
    </svg>
  );
}

export function UpwardMoveButton({ progress, reduced }) {
  const [hovered, setHovered] = useState(false);
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - progress * circumference;

  const scrollToTop = () => {
    if (window.__beelLenis) {
      window.__beelLenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {progress > 0.08 && (
        <motion.button
          initial={{ opacity: 0, scale: 0.7, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 15 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="custom-upward-button back-top"
          onClick={scrollToTop}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label="Scroll back to top"
          title="Scroll back to top"
        >
          {/* Radial progress ring SVG */}
          <svg className="upward-progress-ring" viewBox="0 0 48 48" aria-hidden="true">
            <circle
              className="progress-ring-bg"
              cx="24"
              cy="24"
              r={radius}
            />
            <circle
              className="progress-ring-indicator"
              cx="24"
              cy="24"
              r={radius}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeDashoffset
              }}
            />
          </svg>

          {/* Custom Upward Move Icon */}
          <span className="upward-icon-inner">
            <UpwardMoveIcon />
          </span>

          {/* Micro Tooltip */}
          <span className={`upward-tooltip ${hovered ? 'visible' : ''}`}>
            TOP
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function GlobalMotion() {
  const reduced = useReducedMotion();
  const cursor = useRef();
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'instant'});
  }, [location.pathname]);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({duration: 0.85, smoothWheel: true});
    let raf;
    const tick = time => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.__beelLenis = lenis;
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      delete window.__beelLenis;
    };
  }, [reduced]);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
    };
    window.addEventListener('scroll', update, {passive: true});
    
    const move = e => {
      if (cursor.current && !reduced) {
        cursor.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        cursor.current.classList.toggle('hover', !!e.target.closest('a, button, [role="button"]'));
      }
    };
    window.addEventListener('pointermove', move, {passive: true});

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('pointermove', move);
    };
  }, [reduced]);

  return (
    <>
      <div className="scroll-progress" style={{transform: `scaleX(${progress})`}} />
      <div ref={cursor} className="custom-cursor" aria-hidden="true" />
      <UpwardMoveButton progress={progress} reduced={reduced} />
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <Logo />
              <span>beel<span className="brand-sub">OFFICIALS</span></span>
            </Link>
            <p className="footer-company-mission">
              <strong>We build software for the future.</strong><br />
              Custom Software • AI • Cloud • Automation • Web • Mobile • Enterprise
            </p>
            <div className="footer-status-pill">
              <span className="status-indicator-dot" />
              <span>SYSTEMS OPERATIONAL • GLOBAL DELIVERY</span>
            </div>
            <div className="footer-social-wrapper">
              <span className="social-label">OFFICIAL CHANNELS</span>
              <div className="social-links">
                <a 
                  href={contactConfig.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-tag linkedin-tag"
                  aria-label="Beel Officials on LinkedIn"
                >
                  <Linkedin size={13} className="social-icon" />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={12} className="social-arrow" />
                </a>
                <a 
                  href={contactConfig.whatsapp} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-tag whatsapp-tag"
                  aria-label="Chat with Beel Officials on WhatsApp"
                >
                  <MessageCircle size={13} className="social-icon" />
                  <span>WhatsApp</span>
                  <ArrowUpRight size={12} className="social-arrow" />
                </a>
                <a 
                  href={contactConfig.instagram} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-tag instagram-tag"
                  aria-label="Beel Officials on Instagram"
                >
                  <Instagram size={13} className="social-icon" />
                  <span>Instagram</span>
                  <ArrowUpRight size={12} className="social-arrow" />
                </a>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h3>Navigation</h3>
            {navigation.map(([n, t]) => (
              <Link key={t} to={t} className="footer-nav-link">{n}</Link>
            ))}
          </div>

          <div className="footer-col">
            <h3>Core Capabilities</h3>
            {services.map(s => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="footer-nav-link">
                {s.name}
              </Link>
            ))}
          </div>

          <div className="footer-col footer-col-contact">
            <h3>Discuss A Project</h3>
            <p className="footer-discuss-note">Ready to transform your technical vision into scalable software?</p>
            <Link className="button footer-discuss-cta" to="/discuss-project">
              Discuss Project <ArrowUpRight size={15} />
            </Link>
            <div className="footer-contact-details">
              <a href={`mailto:${contactConfig.email}`} className="footer-contact-item">
                <Mail size={13} />
                <span>{contactConfig.email}</span>
              </a>
              <a href={contactConfig.whatsapp} target="_blank" rel="noreferrer" className="footer-contact-item footer-whatsapp-item">
                <MessageCircle size={13} />
                <span>{contactConfig.phone} (WhatsApp)</span>
              </a>
              <a href={contactConfig.phoneHref} className="footer-contact-item">
                <Phone size={13} />
                <span>{contactConfig.phone}</span>
              </a>
              <span className="footer-loc">
                <MapPin size={13} />
                <span>{contactConfig.location}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Beel Officials. All rights reserved.</span>
          <div className="footer-legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="back-to-top-btn">
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

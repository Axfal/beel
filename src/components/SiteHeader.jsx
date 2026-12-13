'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/lib/seed-data';

export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkNav, setDarkNav] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('m-open', menuOpen);
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('m-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const updateNavTheme = () => {
      const navySections = document.querySelectorAll('[data-bg="navy"]');
      const navMid = 42;
      let isDark = false;
      navySections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= navMid && rect.bottom >= navMid) isDark = true;
      });
      setDarkNav(isDark);
    };
    window.addEventListener('scroll', updateNavTheme, { passive: true });
    window.addEventListener('resize', updateNavTheme, { passive: true });
    updateNavTheme();
    return () => {
      window.removeEventListener('scroll', updateNavTheme);
      window.removeEventListener('resize', updateNavTheme);
    };
  }, [pathname]);

  const desktopLinks = navigation.filter(([, href]) => href !== '/discuss-project');

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={`nav ${darkNav ? 'dark' : ''}`} id="navbar">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="beel Home">
            <img src="/beel-logo.png" alt="beel" className="brand-logo" />
          </Link>

          <nav className="links" aria-label="Main navigation">
            {desktopLinks.map(([label, href]) => (
              <Link key={href} href={href} className={pathname === href ? 'active' : ''}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="nav-actions">
            <Link href="/discuss-project" className="pill pill-navy nav-cta">
              <span>Discuss Project</span>
              <span className="ar" aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              className="burger"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <i /><i />
            </button>
          </div>
        </div>
      </header>

      <div className="mmenu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
        <nav aria-label="Mobile navigation">
          {navigation.map(([label, href], i) => (
            <Link key={href} href={href} className="m-link" onClick={() => setMenuOpen(false)}>
              <span><span className="m-num">0{i + 1}</span>{label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <div className="m-cta">
          <Link href="/discuss-project" className="pill pill-cream" onClick={() => setMenuOpen(false)}>
            <span>Start Project Discussion</span>
            <span className="ar" aria-hidden="true">→</span>
          </Link>
          <p>We build software for the future.<br />Custom Enterprise Software Systems • AI • Cloud • Automation • Web • Mobile</p>
        </div>
      </div>
    </>
  );
}

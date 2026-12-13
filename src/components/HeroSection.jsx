'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [counts, setCounts] = useState({ uptime: '99.99%', systems: '40+', velocity: '10x' });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let frameId;
    const duration = 900;
    const start = performance.now();

    const animate = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts({
        uptime: `${(99.99 * eased).toFixed(2)}%`,
        systems: `${Math.round(40 * eased)}+`,
        velocity: `${Math.max(1, Math.round(10 * eased))}x`
      });
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 14;
    sectionRef.current.style.setProperty('--hx', `${x}px`);
    sectionRef.current.style.setProperty('--hy', `${y}px`);
  };

  const handlePointerLeave = () => {
    if (!sectionRef.current) return;
    sectionRef.current.style.setProperty('--hx', '0px');
    sectionRef.current.style.setProperty('--hy', '0px');
  };

  const toggleVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="hero hero-dark"
      data-bg="navy"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-grid-bg" aria-hidden="true" />

      {/* Center-Right Video Stage */}
      <div className="hero-video-stage" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-bg-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-feather" />
      </div>

      <div className="hero-scrim-dark" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap hero-dark-wrap">
        <div className="hero-dark-content">
          <div className="hero-kicker hero-stagger-1">
            <span className="kicker-dot" aria-hidden="true" />
            <span>Software Development &amp; Digital Innovation</span>
          </div>

          <h1 className="mega hero-title">
            <span className="w">We</span> <span className="w">build</span> <span className="w">software</span><br />
            <span className="w">for</span> <span className="w">the</span> <span className="w hero-accent-word">future.</span>
          </h1>

          <p className="hero-sub hero-stagger-2">
            From strategic architecture to mission-critical production platforms.
            We partner with visionary enterprises to build custom software, intelligent AI models,
            cloud infrastructure, and fluid mobile apps.
          </p>

          <p className="hero-domains hero-stagger-3">
            Custom Enterprise Software Systems · AI · Cloud · Automation · Web · Mobile
          </p>

          <div className="hero-actions hero-stagger-4">
            <Link href="/discuss-project" className="pill pill-lime">
              <span>Discuss Your Project</span>
              <span className="ar" aria-hidden="true">→</span>
            </Link>
            <Link href="/portfolio" className="pill pill-line-dark">
              <span>Explore Portfolio</span>
              <span className="ar" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="hero-stats-bar hero-stagger-5">
            <div className="hero-stat-item">
              <strong>{counts.uptime}</strong>
              <span>Target Cloud Uptime</span>
            </div>
            <div className="hero-stat-item">
              <strong>{counts.systems}</strong>
              <span>Systems Deployed</span>
            </div>
            <div className="hero-stat-item">
              <strong>{counts.velocity}</strong>
              <span>Automation Velocity</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap hero-bottom-bar">
        <a href="#capabilities" className="hero-scroll-cue">
          <span>Scroll to explore</span>
          <span className="scroll-arrow" aria-hidden="true">↓</span>
        </a>

        <button
          type="button"
          className="hero-video-toggle"
          onClick={toggleVideo}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
        >
          <span className="v-dot" />
          {playing ? 'Motion Active' : 'Motion Paused'}
        </button>
      </div>
    </section>
  );
}

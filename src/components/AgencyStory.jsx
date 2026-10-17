import { useEffect, useRef, useState } from 'react';
import { Play, Pause, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Reveal, SectionHeading } from './ui';

export function StudioFilm() {
  const video = useRef(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const element = video.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced && !navigator.connection?.saveData) {
        element.src ||= '/studio-film.mp4';
        element.play().catch(() => {});
      } else element.pause();
    }, { threshold: .25 });
    observer.observe(element);
    return () => { observer.disconnect(); element.pause(); };
  }, [reduced]);
  const toggle = () => {
    if (!video.current.getAttribute('src')) video.current.src = '/studio-film.mp4';
    if (video.current.paused) video.current.play().catch(() => {});
    else video.current.pause();
  };
  return <section className="section wrap studio-section">
    <SectionHeading eyebrow="HOW WE WORK" title={<>Thoughtful people.<br />Purposeful technology.</>} text="Focus, collaboration, and care — the mindset behind every considered digital experience." />
    <Reveal className="studio-film">
      <video ref={video} muted loop playsInline preload="none" poster="/studio-poster.webp" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="Editorial video of a professional working on a laptop" />
      <div className="studio-film-shade" />
      <div className="studio-film-caption"><span className="eyebrow">THE CRAFT BEHIND THE CODE</span><h3>Great work starts<br />with a little more care.</h3><p>From understanding the challenge<br />to refining the smallest interaction.</p></div>
      <div className="studio-film-bottom"><span>EDITORIAL FILM · PROVIDED FOOTAGE</span><button className="studio-play" onClick={toggle} aria-label={playing ? 'Pause studio video' : 'Play studio video'}>{playing ? <Pause size={16} /> : <Play size={16} />}<span>{playing ? 'Pause film' : 'Play film'}</span></button></div>
    </Reveal>
  </section>;
}

const team = [
  { name: 'Muhammad Anfal', role: 'CEO & Founder', expertise: ['Mobile & Backend Engineering'], image: '/team/muhammad-anfal.webp', width: 640, height: 640, background: 'light' },
  { name: 'Muhammad Takmeel', role: 'Co-Founder', expertise: ['Fullstack Development & AI/ML Engineering'], image: '/team/muhammad-takmeel.webp', width: 1254, height: 1254, background: 'dark' },
];

export function TeamSection() {
  return <section className="section wrap people-section">
    <SectionHeading side="center" eyebrow="THE PEOPLE BEHIND THE CODE" title="Meet Our Leadership" text="The minds driving innovation at Beel Officials." />
    <div className="people-grid founders-grid">{team.map((person, index) => <Reveal className="person-card" key={person.name} delay={index * .05}>
      <div className={'person-portrait founder-portrait portrait-' + person.background}><img src={person.image} width={person.width} height={person.height} loading="lazy" alt={person.name + ', ' + person.role + ' at Beel Officials'} /><span className="person-number">0{index + 1}</span></div>
      <div className="person-copy"><p className="person-role">{person.role}</p><h3>{person.name}</h3>{person.expertise && <p className="founder-expertise">{person.expertise.join(' · ')}</p>}</div>
    </Reveal>)}</div>
    <div className="people-bottom"><p>Curious minds. Shared standards. A considered approach.</p><Link to="/careers" className="text-link">Explore our culture <ArrowUpRight size={18} /></Link></div>
  </section>;
}


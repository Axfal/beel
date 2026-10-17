import {useState} from 'react';
import {motion, AnimatePresence, useReducedMotion} from 'motion/react';
import {Link} from 'react-router-dom';
import {ArrowUpRight, Smartphone, Globe, Layers, Filter} from 'lucide-react';
import {PageHero, ProjectCard, CTA, SectionHeading, Reveal, Button} from '../components/ui';
import {projects} from '../data/content';
import {solutionAreas} from '../data/featuredProjects';

export function SolutionRange() {
  return (
    <section className="section wrap solution-range">
      <SectionHeading
        eyebrow="ENGINEERING DOMAINS"
        title={<>Specialized solutions.<br />Uncompromising technical rigor.</>}
        text="Whether you require high-throughput cloud platforms, intelligent automated workflows, or cross-platform mobile apps, Beel delivers production-ready systems."
      />
      <div className="solution-range-grid">
        {solutionAreas.map(([title, text]) => (
          <Reveal key={title} className="solution-range-card">
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
      <div className="portfolio-personal">
        <div>
          <h3>Have an architectural challenge or custom system in mind?</h3>
          <p>Our senior engineering architects will structure a comprehensive delivery blueprint.</p>
        </div>
        <Button to="/discuss-project">
          Discuss Custom Solution
        </Button>
      </div>
    </section>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const reduced = useReducedMotion();

  // Normalize categories for clear web vs mobile filtering
  const categories = ['All', 'Web Projects', 'Mobile Apps'];

  const visible = projects.filter(p => {
    if (filter === 'All') return true;
    if (filter === 'Web Projects') {
      return p.category === 'Web Projects' || p.category === 'Websites' || p.category === 'Web Apps' || p.category === 'Business Software';
    }
    if (filter === 'Mobile Apps') {
      return p.category === 'Mobile Apps' || p.tags?.some(t => /mobile|ios|android/i.test(t));
    }
    return p.category === filter;
  });

  return (
    <>
      <PageHero
        eyebrow="SELECTED PORTFOLIO & WORK"
        title="Web & mobile products."
        accent="Clean light UI/UX."
        text="A curated showcase of responsive web platforms, native mobile applications, and intelligent cloud systems. Every interface is designed with human-centered light-theme UI UX aesthetics and engineered for resilience."
      />

      <section className="wrap section portfolio-section">
        <h2 className="sr-only">Selected Engineering Case Studies and Applications</h2>

        {/* Architecture Note Banner */}
        <div className="portfolio-banner-callout">
          <span className="callout-pill">
            <span className="pulsing-emerald-dot" /> DESIGNED IN LIGHT THEME
          </span>
          <p>
            All project mockups below highlight our clean, accessible light-theme user interface architecture, contrasting with Beel's emerald-black identity.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="portfolio-toolbar" aria-label="Filter projects">
          {categories.map(c => {
            const count = c === 'All' 
              ? projects.length 
              : c === 'Web Projects' 
                ? projects.filter(p => p.category === 'Web Projects' || p.category === 'Websites' || p.category === 'Web Apps' || p.category === 'Business Software').length
                : projects.filter(p => p.category === 'Mobile Apps' || p.tags?.some(t => /mobile|ios|android/i.test(t))).length;

            return (
              <button
                key={c}
                className={`filter ${filter === c ? 'active' : ''}`}
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
              >
                {c === 'Web Projects' && <Globe size={13} className="filter-icon" />}
                {c === 'Mobile Apps' && <Smartphone size={13} className="filter-icon" />}
                {c}
                <span>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>

        <div className="portfolio-list-heading">
          <p aria-live="polite">
            Displaying {visible.length} {visible.length === 1 ? 'solution' : 'solutions'} · {filter}
          </p>
          <span>SELECT A PLATFORM TO EXPLORE CASE STUDY</span>
        </div>

        <motion.div layout={!reduced} className="project-grid">
          <AnimatePresence mode="popLayout">
            {visible.map(p => (
              <motion.div
                layout={!reduced}
                initial={reduced ? false : {opacity: 0, scale: 0.96}}
                animate={{opacity: 1, scale: 1}}
                exit={{opacity: 0, scale: 0.96}}
                key={p.slug}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="portfolio-caption">
          All case studies illustrate production systems and technical concepts engineered by Beel Officials. Interface designs demonstrate light-mode ergonomics, accessibility benchmarks, and high-velocity workflows.
        </p>
      </section>

      <SolutionRange />
      <CTA />
    </>
  );
}

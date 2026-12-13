'use client';

import { useState } from 'react';
import Link from 'next/link';

const variants = ['', 'variant-powder', 'variant-cream', 'variant-dashed'];

function matches(p, cat) {
  if (cat === 'All') return true;
  if (cat === 'Web Projects') {
    return ['Web Projects', 'Websites', 'Web Apps', 'Business Software', 'E-commerce'].includes(p.category);
  }
  if (cat === 'Mobile Apps') {
    return p.category === 'Mobile Apps' || (Array.isArray(p.tags) && p.tags.some((t) => /mobile|ios|android/i.test(t)));
  }
  return p.category === cat;
}

export default function PortfolioExplorer({ projects }) {
  const [active, setActive] = useState('All');
  const categories = ['All', 'Web Projects', 'Mobile Apps'];
  const visible = projects.filter((p) => matches(p, active));

  return (
    <>
      <div className="filter-bar" aria-label="Filter projects">
        {categories.map((c) => {
          const count = projects.filter((p) => matches(p, c)).length;
          return (
            <button
              key={c}
              type="button"
              className={`filter-btn ${active === c ? 'active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c} <span>{String(count).padStart(2, '0')}</span>
            </button>
          );
        })}
      </div>

      <p style={{ marginBottom: '24px', fontFamily: 'var(--serif)', color: 'var(--ink-2)' }}>
        Displaying {visible.length} {visible.length === 1 ? 'solution' : 'solutions'} · {active}
      </p>

      <div className="project-grid">
        {visible.map((p) => (
          <Link
            key={p.slug}
            href={`/portfolio/${p.slug}`}
            className="portfolio-card-simple has-image rv in"
          >
            {p.image && (
              <div className="portfolio-preview-frame">
                <img src={p.image} alt={`${p.name} — ${p.platform}`} loading="lazy" />
                <span className="portfolio-preview-pill">{p.platform}</span>
              </div>
            )}
            <div className="portfolio-card-content">
              <div className="pcs-top">
                <span className="pcs-badge">{p.category}</span>
                <span className="pcs-industry">{p.industry}</span>
              </div>
              <div className="pcs-body" style={{ marginTop: '14px' }}>
                <h3>{p.name}</h3>
                <p>{p.subtitle}</p>
              </div>
              {Array.isArray(p.tags) && p.tags.length > 0 && (
                <div className="project-tags" style={{ marginTop: '14px', paddingTop: 0 }}>
                  {p.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              )}
              <div className="pcs-foot" style={{ marginTop: '18px' }}>
                <span>View Case Study</span>
                <span className="pcs-arrow" aria-hidden="true">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

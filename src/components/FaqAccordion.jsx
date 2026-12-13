'use client';

import { useState } from 'react';

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-list">
      {faqs.map((item, idx) => {
        const q = item.question || item[0];
        const a = item.answer || item[1];
        const isOpen = openIndex === idx;
        return (
          <div key={q} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span>{q}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </button>
            <div className="faq-a">
              <div className="faq-a-inner">
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

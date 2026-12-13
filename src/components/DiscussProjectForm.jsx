'use client';

import { useState } from 'react';
import { contactConfig } from '@/lib/seed-data';

const capabilityOptions = [
  ['Custom Enterprise Software Systems', 'Bespoke enterprise software, ERPs & distributed systems'],
  ['Artificial Intelligence', 'LLM agents, predictive pipelines & neural models'],
  ['Cloud Infrastructure', 'Kubernetes, multi-cloud & 99.99% uptime infra'],
  ['Intelligent Automation', 'Process automation & seamless system sync'],
  ['Modern Web Applications', 'High-performance web platforms'],
  ['Mobile App Development', 'Fluid Flutter & native iOS/Android applications']
];

const scopeOptions = [
  'MVP from Scratch',
  'Platform Re-architecture',
  'Enterprise System Suite',
  'AI / LLM Integration',
  'High-Scale Cloud Migration',
  'Dedicated Engineering Squad',
  'Performance & Security Audit'
];

const timelineOptions = [
  'Fast-track (< 4 weeks)',
  'Standard Sprint (2-3 months)',
  'Enterprise Roadmap (4-6 months)',
  'Long-term Dedicated Partnership'
];

const budgetOptions = ['$5k - $15k', '$15k - $30k', '$30k - $60k', '$60k+'];

export default function DiscussProjectForm() {
  const [selectedServices, setSelectedServices] = useState(['Custom Enterprise Software Systems']);
  const [scope, setScope] = useState('MVP from Scratch');
  const [timeline, setTimeline] = useState('Standard Sprint (2-3 months)');
  const [budget, setBudget] = useState('$15k - $30k');
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', description: '' });
  const [status, setStatus] = useState({ type: 'idle', msg: '' });
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const toggleService = (val) => {
    setSelectedServices((prev) => {
      if (prev.includes(val)) return prev.length > 1 ? prev.filter((x) => x !== val) : prev;
      return [...prev, val];
    });
  };

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (
      form.name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ||
      form.description.trim().length < 15
    ) {
      setStatus({
        type: 'error',
        msg: 'Please enter your name, a valid work email, and at least 15 characters describing your project vision.'
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'sending', msg: 'Submitting your engineering brief...' });

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiry_type: 'project_brief',
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          phone: form.phone.trim(),
          services: selectedServices.join(', '),
          scope,
          timeline,
          budget,
          message: form.description.trim()
        })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Submission failed');
      setSubmittedRecord({
        id: json.inquiry.id,
        name: form.name.trim(),
        email: form.email.trim(),
        services: selectedServices.join(', '),
        scope,
        timeline,
        budget
      });
      setStatus({
        type: 'success',
        msg: `Message sent successfully! Engineering brief Reference #${json.inquiry.id} has been saved.`
      });
      setForm({ name: '', email: '', company: '', phone: '', description: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        msg: `${err.message}. Please email ${contactConfig.email} or message us on WhatsApp (${contactConfig.phone}).`
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="form-card form-sent-card" role="status" aria-live="polite">
        <div className="form-sent-icon" aria-hidden="true">✓</div>
        <span className="eyebrow">Project Brief Sent</span>
        <h3>Thank you, {submittedRecord.name}. Your project brief has been sent.</h3>
        <p>
          Your requirements are saved in our database under <strong>Reference #{submittedRecord.id}</strong>. Our engineering architects will send a technical path to{' '}
          <strong>{submittedRecord.email}</strong> within 4 hours.
        </p>
        <div className="form-sent-meta">
          <span><strong>Capabilities:</strong> {submittedRecord.services}</span>
          <span><strong>Scope:</strong> {submittedRecord.scope}</span>
          <span><strong>Timeline:</strong> {submittedRecord.timeline}</span>
          <span><strong>Budget:</strong> {submittedRecord.budget}</span>
        </div>
        <div style={{ marginTop: '24px' }}>
          <button
            type="button"
            className="pill pill-navy"
            onClick={() => {
              setSubmittedRecord(null);
              setStatus({ type: 'idle', msg: '' });
            }}
          >
            <span>Submit Another Project Brief</span>
            <span className="ar">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <span className="eyebrow">01. Select Capabilities (Multi-select)</span>
      <div className="choice-grid" style={{ marginTop: '18px', marginBottom: '36px' }}>
        {capabilityOptions.map(([label, desc]) => (
          <button
            key={label}
            type="button"
            className={`choice-pill ${selectedServices.includes(label) ? 'selected' : ''}`}
            onClick={() => toggleService(label)}
          >
            <strong>{label}</strong>
            <small>{desc}</small>
          </button>
        ))}
      </div>

      <span className="eyebrow">02. Engagement Scope</span>
      <div className="choice-grid" style={{ marginTop: '18px', marginBottom: '36px' }}>
        {scopeOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`choice-pill ${scope === opt ? 'selected' : ''}`}
            onClick={() => setScope(opt)}
          >
            <strong>{opt}</strong>
          </button>
        ))}
      </div>

      <span className="eyebrow">03. Timeline &amp; Budget</span>
      <div className="choice-grid" style={{ marginTop: '18px', marginBottom: '20px' }}>
        {timelineOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`choice-pill ${timeline === opt ? 'selected' : ''}`}
            onClick={() => setTimeline(opt)}
          >
            <strong>{opt}</strong>
          </button>
        ))}
      </div>
      <div className="choice-grid" style={{ marginBottom: '36px' }}>
        {budgetOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            className={`choice-pill ${budget === opt ? 'selected' : ''}`}
            onClick={() => setBudget(opt)}
          >
            <strong>{opt}</strong>
          </button>
        ))}
      </div>

      <span className="eyebrow">04. Your Details</span>
      <div className="form-grid" style={{ marginTop: '18px' }}>
        <div className="field">
          <label htmlFor="dp-name">Full Name *</label>
          <input id="dp-name" name="name" type="text" value={form.name} onChange={onChange} required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="dp-email">Work Email *</label>
          <input id="dp-email" name="email" type="email" value={form.email} onChange={onChange} required placeholder="you@company.com" />
        </div>
        <div className="field">
          <label htmlFor="dp-company">Company / Organization</label>
          <input id="dp-company" name="company" type="text" value={form.company} onChange={onChange} placeholder="Company name" />
        </div>
        <div className="field">
          <label htmlFor="dp-phone">Phone / WhatsApp</label>
          <input id="dp-phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="+92 310 7855785" />
        </div>
        <div className="field full">
          <label htmlFor="dp-desc">Project Vision &amp; Key Requirements *</label>
          <textarea id="dp-desc" name="description" rows={4} value={form.description} onChange={onChange} required placeholder="Describe your goals, target users, and technical requirements..." />
        </div>
      </div>

      <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
        <button type="submit" className="pill pill-navy" disabled={submitting}>
          <span>{submitting ? 'Saving Brief...' : 'Submit Engineering Brief'}</span>
          <span className="ar">→</span>
        </button>
        <span style={{ fontFamily: 'var(--serif)', fontSize: '15px', color: 'var(--ink-2)' }}>
          Mutual NDA available upon request · Response &lt; 4 hours
        </span>
      </div>
      {status.type !== 'idle' && (
        <div
          className={`form-status show ${status.type === 'success' ? 'success' : status.type === 'error' ? 'error' : ''}`}
          role="status"
          aria-live="polite"
        >
          {status.msg}
        </div>
      )}
    </form>
  );
}

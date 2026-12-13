'use client';

import { useState } from 'react';
import { contactConfig } from '@/lib/seed-data';

export default function ContactForm({ services }) {
  const [form, setForm] = useState({ name: '', email: '', service: '', budget: '', description: '', website: '' });
  const [status, setStatus] = useState({ type: 'idle', msg: '' });
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;

    if (
      form.name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ||
      !form.service ||
      !form.budget ||
      form.description.trim().length < 20
    ) {
      setStatus({
        type: 'error',
        msg: 'Please complete all fields (name, valid email, service, budget, and at least 20 characters describing your project).'
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'sending', msg: 'Sending your brief to beel...' });

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiry_type: 'contact',
          name: form.name.trim(),
          email: form.email.trim(),
          service: form.service,
          budget: form.budget,
          message: form.description.trim()
        })
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Submission failed');
      setSubmittedRecord({
        id: json.inquiry.id,
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        budget: form.budget
      });
      setStatus({
        type: 'success',
        msg: `Message sent successfully! Reference #${json.inquiry.id} has been saved.`
      });
      setForm({ name: '', email: '', service: '', budget: '', description: '', website: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        msg: `${err.message}. You can also email us at ${contactConfig.email} or WhatsApp ${contactConfig.phone}.`
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRecord) {
    return (
      <div className="form-card form-sent-card" role="status" aria-live="polite">
        <div className="form-sent-icon" aria-hidden="true">✓</div>
        <span className="eyebrow">Message Sent</span>
        <h3>Thank you, {submittedRecord.name}. Your message has been sent.</h3>
        <p>
          We have saved your inquiry in our system under <strong>Reference #{submittedRecord.id}</strong> and will reply to{' '}
          <strong>{submittedRecord.email}</strong> within 4 hours.
        </p>
        <div className="form-sent-meta">
          <span><strong>Service:</strong> {submittedRecord.service}</span>
          <span><strong>Budget:</strong> {submittedRecord.budget}</span>
          <span><strong>Status:</strong> Received</span>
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
            <span>Send Another Message</span>
            <span className="ar">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <input type="text" name="website" value={form.website} onChange={onChange} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
      <div className="form-grid">
        <div className="field">
          <label htmlFor="c-name">Full Name *</label>
          <input id="c-name" name="name" type="text" value={form.name} onChange={onChange} required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="c-email">Email Address *</label>
          <input id="c-email" name="email" type="email" value={form.email} onChange={onChange} required placeholder="you@company.com" />
        </div>
        <div className="field">
          <label htmlFor="c-service">Primary Service *</label>
          <select id="c-service" name="service" value={form.service} onChange={onChange} required>
            <option value="">Select a service...</option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="c-budget">Estimated Budget *</label>
          <select id="c-budget" name="budget" value={form.budget} onChange={onChange} required>
            <option value="">Select budget...</option>
            <option value="$5k - $15k">$5k - $15k</option>
            <option value="$15k - $30k">$15k - $30k</option>
            <option value="$30k - $60k">$30k - $60k</option>
            <option value="$60k+">$60k+</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="c-desc">Project Details *</label>
          <textarea id="c-desc" name="description" rows={4} value={form.description} onChange={onChange} required placeholder="Tell us about your project, timeline, and goals (min 20 characters)..." />
        </div>
      </div>
      <div style={{ marginTop: '24px' }}>
        <button type="submit" className="pill pill-navy" disabled={submitting}>
          <span>{submitting ? 'Saving...' : 'Send Message'}</span>
          <span className="ar">→</span>
        </button>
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

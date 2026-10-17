import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, Brain, Cloud, Workflow, Globe, Smartphone, Layers, 
  ArrowRight, Check, Send, ShieldCheck, Clock, DollarSign,
  MessageSquare, ChevronRight, AlertCircle, CheckCircle2, Phone
} from 'lucide-react';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { contactConfig } from '../data/content';

const serviceOptions = [
  { id: 'custom-software', label: 'Custom Software', icon: Code2, desc: 'Bespoke enterprise software & distributed backends' },
  { id: 'ai-ml', label: 'Artificial Intelligence', icon: Brain, desc: 'LLM agents, predictive pipelines & neural models' },
  { id: 'cloud-devops', label: 'Cloud & DevOps', icon: Cloud, desc: 'Kubernetes, multi-cloud & 99.99% uptime infra' },
  { id: 'automation', label: 'Intelligent Automation', icon: Workflow, desc: 'Process automation & seamless system sync' },
  { id: 'web-apps', label: 'Modern Web App', icon: Globe, desc: 'High-performance React/Next.js platforms' },
  { id: 'mobile-apps', label: 'Mobile App (iOS/Android)', icon: Smartphone, desc: 'Fluid Flutter & native mobile applications' },
  { id: 'enterprise-erp', label: 'Enterprise Systems', icon: Layers, desc: 'Mission-critical ERP, POS & secure ledgers' }
];

const scopeOptions = [
  'MVP from Scratch',
  'Platform Re-architecture',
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

const budgetOptions = [
  '$5k - $15k',
  '$15k - $30k',
  '$30k - $60k',
  '$60k+'
];

export default function DiscussProject() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState(['custom-software']);
  const [selectedScope, setSelectedScope] = useState('MVP from Scratch');
  const [selectedTimeline, setSelectedTimeline] = useState('Standard Sprint (2-3 months)');
  const [selectedBudget, setSelectedBudget] = useState('$15k - $30k');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    description: '',
    honeypot: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const abortController = useRef(null);

  const toggleService = (id) => {
    setSelectedServices(prev => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter(s => s !== id) : prev;
      } else {
        return [...prev, id];
      }
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    const err = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      err.name = 'Please provide your name';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      err.email = 'Please provide a valid work email';
    }
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      err.description = 'Please describe your project vision (at least 15 characters)';
    }

    if (Object.keys(err).length > 0) {
      setErrors(err);
      setCurrentStep(3);
      return;
    }

    setStatus('sending');
    abortController.current = new AbortController();

    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: abortController.current.signal,
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          phone: formData.phone.trim(),
          services: selectedServices.join(', '),
          scope: selectedScope,
          timeline: selectedTimeline,
          budget: selectedBudget,
          message: formData.description.trim(),
          _subject: `New Project Discussion Brief from ${formData.name.trim()} (${selectedServices.join(', ')})`,
          _replyto: formData.email.trim(),
          _template: 'table'
        })
      });

      if (!response.ok) throw new Error('Submission failed');
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="ENGINEERING CONSULTATION & BRIEF BUILDER"
        title="Discuss your project."
        accent="Build the future."
        text="Configure your architectural requirements, timelines, and deliverables. Our senior technical leads will review your brief within 24 hours."
      />

      <section className="wrap section discuss-project-section">
        <h2 className="sr-only">Project Specification and Scope Builder</h2>

        <div className="discuss-grid">
          {/* Main Form Flow */}
          <div className="discuss-form-wrapper">
            {/* Step Navigation Tabs */}
            <div className="discuss-step-tabs" role="tablist" aria-label="Brief builder phases">
              {[
                { num: 1, label: '01 Core Domains' },
                { num: 2, label: '02 Scope & Budget' },
                { num: 3, label: '03 Contact & Vision' }
              ].map((s) => (
                <button
                  type="button"
                  key={s.num}
                  role="tab"
                  aria-selected={currentStep === s.num}
                  className={`discuss-tab-btn ${currentStep === s.num ? 'active' : ''}`}
                  onClick={() => setCurrentStep(s.num)}
                >
                  <span className="tab-num">0{s.num}</span>
                  <span className="tab-label">{s.label.slice(3)}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Step 1: Services Selection */}
              {currentStep === 1 && (
                <div className="discuss-step">
                  <div className="step-header">
                    <span className="step-tag">PHASE 01 / 03</span>
                    <h3>Select Engineering Domains</h3>
                    <p>Choose the core technical disciplines required for your product.</p>
                  </div>

                  <div className="services-selection-grid">
                    {serviceOptions.map((opt) => {
                      const Icon = opt.icon;
                      const isSelected = selectedServices.includes(opt.id);
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => toggleService(opt.id)}
                          className={`domain-select-card ${isSelected ? 'active' : ''}`}
                        >
                          <div className="domain-card-head">
                            <Icon size={20} />
                            <span className="domain-check">
                              {isSelected && <Check size={14} />}
                            </span>
                          </div>
                          <h4>{opt.label}</h4>
                          <p>{opt.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="step-nav-row">
                    <div />
                    <button 
                      type="button" 
                      className="button"
                      onClick={() => setCurrentStep(2)}
                    >
                      Continue to Scope & Budget <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Scope & Timeline */}
              {currentStep === 2 && (
                <div className="discuss-step">
                  <div className="step-header">
                    <span className="step-tag">PHASE 02 / 03</span>
                    <h3>Project Scope & Delivery Roadmap</h3>
                    <p>Define the scope phase, anticipated sprint schedule, and investment envelope.</p>
                  </div>

                  <div className="options-group">
                    <label className="sub-label">Target Scope</label>
                    <div className="pill-options">
                      {scopeOptions.map((sc) => (
                        <button
                          type="button"
                          key={sc}
                          onClick={() => setSelectedScope(sc)}
                          className={`pill-option ${selectedScope === sc ? 'active' : ''}`}
                        >
                          {sc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="options-group">
                    <label className="sub-label">Estimated Timeline</label>
                    <div className="pill-options">
                      {timelineOptions.map((tl) => (
                        <button
                          type="button"
                          key={tl}
                          onClick={() => setSelectedTimeline(tl)}
                          className={`pill-option ${selectedTimeline === tl ? 'active' : ''}`}
                        >
                          {tl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="options-group">
                    <label className="sub-label">Investment Range</label>
                    <div className="pill-options">
                      {budgetOptions.map((bg) => (
                        <button
                          type="button"
                          key={bg}
                          onClick={() => setSelectedBudget(bg)}
                          className={`pill-option ${selectedBudget === bg ? 'active' : ''}`}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="step-nav-row">
                    <button 
                      type="button" 
                      className="button secondary"
                      onClick={() => setCurrentStep(1)}
                    >
                      Back to Core Domains
                    </button>
                    <button 
                      type="button" 
                      className="button"
                      onClick={() => setCurrentStep(3)}
                    >
                      Continue to Contact Details <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Contact & Vision */}
              {currentStep === 3 && (
                <div className="discuss-step">
                  <div className="step-header">
                    <span className="step-tag">PHASE 03 / 03</span>
                    <h3>Project Vision & Your Details</h3>
                    <p>Provide context about your product ambitions and how our engineering leads can reach you.</p>
                  </div>

                  <div className="form-fields-grid">
                    <div className="field-group">
                      <label htmlFor="name">Your Name <span>*</span></label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Alex Mercer"
                        value={formData.name}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="email">Work Email <span>*</span></label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="field-group">
                      <label htmlFor="company">Company / Organization</label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Company Ltd."
                        value={formData.company}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="field-group">
                      <label htmlFor="phone">Phone / WhatsApp</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+92 300 1234567"
                        value={formData.phone}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="field-group full-width">
                      <label htmlFor="description">Project Description & Goals <span>*</span></label>
                      <textarea
                        id="description"
                        name="description"
                        rows={5}
                        placeholder="Tell us about the problems you're solving, expected users, technical requirements, or reference platforms..."
                        value={formData.description}
                        onChange={handleInputChange}
                        aria-invalid={!!errors.description}
                      />
                      {errors.description && <span className="field-error">{errors.description}</span>}
                    </div>

                    {/* Honeypot field */}
                    <input
                      type="text"
                      name="honeypot"
                      value={formData.honeypot}
                      onChange={handleInputChange}
                      style={{ display: 'none' }}
                      tabIndex="-1"
                      autoComplete="off"
                    />
                  </div>

                  <div className="step-nav-row">
                    <button 
                      type="button" 
                      className="button secondary"
                      onClick={() => setCurrentStep(2)}
                    >
                      Back to Scope & Budget
                    </button>
                    <button 
                      type="submit" 
                      className="button discuss-submit-button"
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? (
                        <>Transmitting Brief to Beel Labs...</>
                      ) : (
                        <>
                          <Send size={16} /> Submit Project Brief
                        </>
                      )}
                    </button>
                  </div>

                  <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
                    <a 
                      href={contactConfig.whatsapp} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="button secondary whatsapp-fast-button"
                    >
                      <Phone size={16} /> Direct WhatsApp Chat
                    </a>
                  </div>

                  {status === 'success' && (
                    <div className="form-success-banner">
                      <CheckCircle2 size={24} />
                      <div>
                        <h4>Project Brief Received!</h4>
                        <p>Thank you for trusting Beel Officials. Our senior engineering leads are reviewing your specifications and will respond within 24 hours.</p>
                      </div>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="form-error-banner">
                      <AlertCircle size={24} />
                      <div>
                        <h4>Submission Notice</h4>
                        <p>We could not automatically process the brief. Please reach out to us directly via WhatsApp at {contactConfig.phone} or email {contactConfig.email}.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </form>
          </div>

          {/* Interactive Live Blueprint Summary Card */}
          <aside className="discuss-summary-card">
            <div className="summary-sticky">
              <div className="summary-header">
                <span className="blueprint-tag">PROJECT SPECIFICATION</span>
                <h3>Executive Blueprint</h3>
                <span className="live-dot"><span /> LIVE SPEC</span>
              </div>

              <div className="summary-section">
                <span className="summary-label">Target Architecture</span>
                <div className="summary-tags">
                  {selectedServices.map(id => {
                    const found = serviceOptions.find(o => o.id === id);
                    return <span key={id} className="summary-tag">{found ? found.label : id}</span>;
                  })}
                </div>
              </div>

              <div className="summary-stats-grid">
                <div className="summary-stat-box">
                  <span className="stat-label">Scope</span>
                  <strong>{selectedScope}</strong>
                </div>
                <div className="summary-stat-box">
                  <span className="stat-label">Timeline</span>
                  <strong>{selectedTimeline}</strong>
                </div>
                <div className="summary-stat-box full">
                  <span className="stat-label">Budget Range</span>
                  <strong>{selectedBudget}</strong>
                </div>
              </div>

              <div className="summary-guarantees">
                <div className="guarantee-row">
                  <ShieldCheck size={16} />
                  <span>Enterprise Non-Disclosure & Security</span>
                </div>
                <div className="guarantee-row">
                  <Clock size={16} />
                  <span>Technical proposal within 24 hours</span>
                </div>
                <div className="guarantee-row">
                  <ShieldCheck size={16} />
                  <span>Senior engineering architect assigned</span>
                </div>
              </div>

              <div className="direct-talk-card">
                <p>Prefer an immediate technical conversation?</p>
                <a href={`tel:${contactConfig.phone.replace(/\s+/g,'')}`} className="direct-phone-link">
                  {contactConfig.phone}
                </a>
                <span>Lahore, Pakistan • Global Delivery</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

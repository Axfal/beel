import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, MessageSquare, MapPin, CheckCircle2, AlertCircle, LoaderCircle } from 'lucide-react';
import { PageHero, Reveal, FAQAccordion, SectionHeading } from '../components/ui';
import { services, contactConfig } from '../data/content';

const empty = { name: '', email: '', service: '', budget: '', description: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);

  const change = event => {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    setErrors(current => ({ ...current, [event.target.name]: null }));
    setStatus('idle');
  };

  const submit = async event => {
    event.preventDefault();
    if (request.current) return;
    const err = {};
    if (form.name.trim().length < 2) err.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = 'Please enter a valid email address.';
    if (!form.service) err.service = 'Please choose a service.';
    if (!form.budget) err.budget = 'Please choose a budget range.';
    if (form.description.trim().length < 20) err.description = 'Tell us a little more (at least 20 characters).';
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0])?.focus();
      return;
    }
    if (form.website) return;
    const controller = new AbortController();
    request.current = controller;
    setStatus('sending');
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name.trim(), email: form.email.trim(),
          service: form.service, budget: form.budget,
          message: form.description.trim(),
          _subject: 'New project inquiry — Beel Officials',
          _replyto: form.email.trim(), _template: 'table',
          _honey: form.website, _url: window.location.href,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error('Submission rejected');
      if (/activat|confirm your email/i.test(String(result.message || ''))) {
        setStatus('activation');
        return;
      }
      if (result.success !== true && result.success !== 'true') throw new Error('Submission rejected');
      setStatus('success');
      setForm(empty);
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeout);
      request.current = null;
    }
  };

  const sending = status === 'sending';
  const channels = [
    { Icon: Mail, title: 'Email', label: contactConfig.email, href: 'mailto:' + contactConfig.email },
    { Icon: Phone, title: 'Call us', label: contactConfig.phone, href: contactConfig.phoneHref },
    { Icon: MessageSquare, title: 'WhatsApp', label: contactConfig.phone, href: contactConfig.whatsapp },
    { Icon: MapPin, title: 'Location', label: contactConfig.location, href: contactConfig.mapLink },
  ];

  return <>
    <PageHero eyebrow="LET'S MAKE SOMETHING GREAT" title="Big ideas start" accent="with a hello." text="Tell us what you're thinking. A new product, a better experience, or the next step for your business." />
    <section className="section wrap contact-layout">
      <Reveal side="left" className="contact-aside">
        <h2>Your vision.<br />Let's talk about it.</h2>
        <p>A clear brief is a great first step. Share your goals, the people you're building for, and what success looks like.</p>
        <div className="contact-channels">{channels.map(({ Icon, title, label, href }) => <div className="contact-info" key={title}>
          <Icon size={20} />
          <div><h3>{title}</h3><a href={href} {...(href.startsWith('https:') ? { target: '_blank', rel: 'noreferrer' } : {})}>{label}<ArrowUpRight size={14} /></a></div>
        </div>)}</div>
        <div className="contact-note"><span className="status-dot" /><p>Prefer a quick conversation?<br /><a href={contactConfig.whatsapp} target="_blank" rel="noreferrer">Chat with us on WhatsApp ↗</a></p></div>
      </Reveal>
      <Reveal side="right">
        <form className="contact-form" onSubmit={submit} noValidate aria-busy={sending}>
          <div className="form-head"><h3>A little about your project.</h3><span>01 / YOUR BRIEF</span></div>
          <fieldset disabled={sending} className="inquiry-fields">
            <div className="form-honeypot" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" value={form.website} onChange={change} tabIndex={-1} autoComplete="off" /></div>
            <div className="form-row">
              {[['name', 'Your name', 'text', 'Alex Morgan'], ['email', 'Email address', 'email', 'you@company.com']].map(([name, label, type, placeholder]) => <div className="field" key={name}>
                <label htmlFor={name}>{label} <span>*</span></label>
                <input id={name} name={name} type={type} placeholder={placeholder} autoComplete={name === 'name' ? 'name' : 'email'} value={form[name]} onChange={change} required maxLength={name === 'name' ? 100 : 254} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? name + '-error' : undefined} />
                {errors[name] && <small id={name + '-error'} className="field-error">{errors[name]}</small>}
              </div>)}
            </div>
            <div className="field">
              <label htmlFor="service">What can we help you with? <span>*</span></label>
              <select id="service" name="service" value={form.service} onChange={change} required aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}>
                <option value="">Select a service</option>{services.map(service => <option key={service.slug} value={service.name}>{service.name}</option>)}
                <option>Software Maintenance & Support</option><option>Let's figure it out together</option>
              </select>
              {errors.service && <small id="service-error" className="field-error">{errors.service}</small>}
            </div>
            <fieldset className="budget-field">
              <legend>Estimated budget <span>*</span></legend>
              <div className="budget-options">{['Under $5k', '$5k–$15k', '$15k–$30k', '$30k+', 'Not sure yet'].map(budget => <label key={budget} className={form.budget === budget ? 'selected' : ''}>
                <input id={budget === 'Under $5k' ? 'budget' : undefined} name="budget" type="radio" value={budget} checked={form.budget === budget} onChange={change} aria-describedby={errors.budget ? 'budget-error' : undefined} />{budget}
              </label>)}</div>
              {errors.budget && <small id="budget-error" className="field-error">{errors.budget}</small>}
            </fieldset>
            <div className="field">
              <label htmlFor="description">Tell us about your idea <span>*</span></label>
              <textarea id="description" name="description" placeholder="What would you like to build? Tell us about your goals, timeline, and the challenge you'd like to solve." value={form.description} onChange={change} required minLength={20} maxLength={5000} rows={5} aria-invalid={!!errors.description} aria-describedby={errors.description ? 'description-error' : undefined} />
              {errors.description && <small id="description-error" className="field-error">{errors.description}</small>}
            </div>
            <p className="form-disclaimer">Your inquiry is sent to Beel Officials through FormSubmit. <Link to="/privacy">Privacy Policy</Link>. Budget ranges help shape your brief and are not quotations.</p>
            <button className="button" type="submit" disabled={sending}>{sending ? <>Sending…<LoaderCircle className="sending-spinner" size={18} /></> : <>Send Message<ArrowUpRight size={18} /></>}</button>
          </fieldset>
          {status === 'success' && <div className="form-success" role="status"><CheckCircle2 size={24} /><div><b>Your inquiry has been submitted.</b><p>Thank you for sharing your idea. The email service has accepted your message for Beel Officials.</p></div></div>}
          {status === 'activation' && <div className="form-feedback" role="status"><AlertCircle size={24} /><div><b>Email setup needs confirmation.</b><p>The website owner needs to activate the form from the email sent to {contactConfig.email}. Your brief is still here. For immediate help, <a href={contactConfig.whatsapp} target="_blank" rel="noreferrer">contact us on WhatsApp</a>.</p></div></div>}
          {status === 'error' && <div className="form-feedback error" role="alert"><AlertCircle size={24} /><div><b>We couldn't confirm your submission.</b><p>Your details are still here. Please try again, email <a href={'mailto:' + contactConfig.email}>{contactConfig.email}</a>, or <a href={contactConfig.whatsapp} target="_blank" rel="noreferrer">message us on WhatsApp</a>.</p></div></div>}
        </form>
      </Reveal>
    </section>
    <section className="section wrap faq-section"><SectionHeading eyebrow="BEFORE WE START" title="A few helpful answers." /><FAQAccordion /></section>
    <section className="section wrap location-section">
      <SectionHeading eyebrow="BASED IN LAHORE" title="Local roots. Digital possibilities." text="Lahore, Punjab, Pakistan." />
      <Reveal className="location-map"><iframe title="Map of Lahore, Pakistan" src={contactConfig.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="map-caption"><MapPin size={18} /><span>{contactConfig.location}</span><a href={contactConfig.mapLink} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={16} /></a></div></Reveal>
    </section>
  </>;
}

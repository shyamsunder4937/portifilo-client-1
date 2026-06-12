import { useRef, useState, useLayoutEffect } from 'react';
import emailjs from '@emailjs/browser';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

// ─── Replace these with your EmailJS credentials ────────────────────────────
const EMAILJS_SERVICE_ID = 'service_pm7gyif';
const EMAILJS_TEMPLATE_ID = 'template_43ffycb';
const EMAILJS_PUBLIC_KEY = 'olZ4mUGvLKPUNDewc';
// ─────────────────────────────────────────────────────────────────────────────

const INITIAL = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headingRef = useRef(null);
  const leftRef = useRef(null);
  const formRef = useRef(null);

  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  /* ── GSAP entrance ──────────────────────────────────────────────────────── */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 10%',
          toggleActions: 'play reverse play reverse',
        },
      });

      tl.from(tagRef.current, {
        y: -24, opacity: 0, scale: 0.85,
        duration: 0.5, ease: 'back.out(1.7)', clearProps: 'all',
      });

      tl.from(headingRef.current, {
        clipPath: 'inset(0 100% 0 0)', opacity: 0,
        duration: 0.8, ease: 'power3.inOut', clearProps: 'all',
      }, '-=0.3');

      tl.from(leftRef.current, {
        x: -50, opacity: 0,
        duration: 0.7, ease: 'power3.out', clearProps: 'all',
      }, '-=0.5');

      tl.from(formRef.current, {
        x: 50, opacity: 0,
        duration: 0.7, ease: 'power3.out', clearProps: 'all',
      }, '<');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ── Validation ─────────────────────────────────────────────────────────── */
  const validate = () => {
    const e = {};
    if (!fields.name.trim()) e.name = 'Name is required.';
    if (!fields.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      e.email = 'Enter a valid email address.';
    if (!fields.subject.trim()) e.subject = 'Subject is required.';
    if (!fields.message.trim()) e.message = 'Message is required.';
    else if (fields.message.trim().length < 20) e.message = 'Message must be at least 20 characters.';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  /* ── Submit ─────────────────────────────────────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: fields.name,
          from_email: fields.email,
          subject: fields.subject,
          message: fields.message,
          reply_to: fields.email,
        },
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      setFields(INITIAL);
    } catch {
      setStatus('error');
    }
  };

  const resetStatus = () => setStatus('idle');

  /* ── Render ─────────────────────────────────────────────────────────────── */
  return (
    <section className="contact-section" id="contact" ref={sectionRef}>

      {/* Header */}
      <div className="contact-header">
        <span className="contact-tag" ref={tagRef}>Contact</span>
        <h2 className="contact-heading" ref={headingRef}>
          Get In <span className="contact-heading-accent">Touch</span>
        </h2>
      </div>

      <div className="contact-body">

        {/* Left — info panel */}
        <div className="contact-left" ref={leftRef}>
          <p className="contact-intro">
            I am currently open to internship opportunities, project collaborations,
            and research engagements. Feel free to reach out — I will respond within
            24 hours.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span className="contact-info-label">Email</span>
              <a href="mailto:rohithaaa26@gmail.com" className="contact-info-value">
                rohithaaa26@gmail.com
              </a>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Location</span>
              <span className="contact-info-value">Eluru, Andhra Pradesh, India</span>
            </div>
            <div className="contact-info-item">
              <span className="contact-info-label">Availability</span>
              <span className="contact-info-value contact-available">
                <span className="contact-available-dot" />
                Open to Opportunities
              </span>
            </div>
          </div>

          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/rohitha-sri-sai-bonu"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              LinkedIn
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
            <a
              href="/ROHITHA.B(23B01A0110).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-link"
            >
              Download CV
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right — form */}
        <div className="contact-form-wrap" ref={formRef}>

          {status === 'success' ? (
            <div className="contact-success">
              <div className="contact-success-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h3 className="contact-success-title">Message Sent</h3>
              <p className="contact-success-text">
                Thank you for reaching out. I will get back to you shortly.
              </p>
              <button className="contact-reset-btn" onClick={resetStatus}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="cf-name" className="contact-label">Full Name</label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    className={`contact-input${errors.name ? ' input-error' : ''}`}
                    placeholder="Rohitha Sri Sai Bonu"
                    value={fields.name}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                  />
                  {errors.name && <span className="contact-error">{errors.name}</span>}
                </div>

                <div className="contact-field">
                  <label htmlFor="cf-email" className="contact-label">Email Address</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    className={`contact-input${errors.email ? ' input-error' : ''}`}
                    placeholder="you@example.com"
                    value={fields.email}
                    onChange={handleChange}
                    disabled={status === 'sending'}
                  />
                  {errors.email && <span className="contact-error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="cf-subject" className="contact-label">Subject</label>
                <input
                  id="cf-subject"
                  name="subject"
                  type="text"
                  className={`contact-input${errors.subject ? ' input-error' : ''}`}
                  placeholder="Internship Inquiry / Project Collaboration"
                  value={fields.subject}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                />
                {errors.subject && <span className="contact-error">{errors.subject}</span>}
              </div>

              <div className="contact-field">
                <label htmlFor="cf-message" className="contact-label">Message</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={6}
                  className={`contact-textarea${errors.message ? ' input-error' : ''}`}
                  placeholder="Write your message here..."
                  value={fields.message}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                />
                {errors.message && <span className="contact-error">{errors.message}</span>}
              </div>

              {status === 'error' && (
                <p className="contact-send-error">
                  Something went wrong. Please try again or email directly at rohithaaa26@gmail.com.
                </p>
              )}

              <button
                type="submit"
                className={`contact-submit${status === 'sending' ? ' contact-submit--sending' : ''}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  <>
                    <span className="contact-spinner" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer strip */}
      <div className="contact-footer">
        <p className="contact-footer-text">
          &copy; {new Date().getFullYear()} Rohitha Sri Sai Bonu — Civil Engineer
        </p>
      </div>

      {/* Decoration */}
      <div className="contact-deco" aria-hidden="true">
        <div className="contact-deco-ring" />
        <div className="contact-deco-dots" />
      </div>
    </section>
  );
};

export default Contact;

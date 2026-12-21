import { useState, useRef, useEffect } from 'react';
import './Contact.css';

const inbox = 'vivekgowdabn444@gmail.com';

export default function Contact() {
  const [sender, setSender] = useState('');
  const [status, setStatus] = useState('idle');
  const [draft, setDraft] = useState('');
  const sending = status === 'sending';
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    let cleanups = [];

    const initAnim = async () => {
      const gsapModule = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.default || gsapModule.gsap || gsapModule;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      const card = cardRef.current;
      if (!section || !card) return;

      const cardTween = gsap.fromTo(
        card,
        {
          y: 45,
          opacity: 0.2,
          scale: 0.98,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      cleanups.push(() => cardTween.kill());
    };

    initAnim();

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    const body = `${fields.message}\n\n${fields.name}\n${fields.email}\n${fields.phone}`;
    setDraft(`mailto:${inbox}?subject=${encodeURIComponent(fields.reason)}&body=${encodeURIComponent(body)}`);

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
        keepalive: true,
        signal: AbortSignal.timeout(125000),
      });
      if (!response.ok || (await response.json()).sent !== true) {
        setStatus('error');
        return;
      }
      setSender(fields.name.trim());
      setDraft('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="contact"
      data-header-theme="dark"
      aria-label="Contact Section"
    >
      {/* 1. Full-screen background video (Sky / Clouds from Pamidor) */}
      <video
        aria-hidden="true"
        poster="/assets/form-sky.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="contact__bg-video"
      >
        <source src="/assets/form-sky.mp4" type="video/mp4" />
      </video>

      {/* Subtle overlay to ensure the video blends cleanly */}
      <div className="contact__video-overlay" aria-hidden="true" />

      {/* 2. Dark floating contact box centered on top of video */}
      <div className="contact__container">
        <div ref={cardRef} id="start-project" className="contact__card">
          {/* Small Top Label */}
          <div className="contact__label-wrap">
            <span className="contact__small-label">(LEAVE YOUR DETAILS)</span>
          </div>

          {/* Big Heading: OPEN THE DOOR with signature Pamidor kinetic animation */}
          <h2 className="contact__heading" data-door="true">
            OPEN THE{' '}
            <span className="contact__door-nowrap">
              DO<span className="door-o">O</span><span className="door-r">R</span>
            </span>
          </h2>

          {/* Subtext: Clickable email */}
          <div className="contact__subtext-row">
            <span className="contact__subtext-label">Or just write:</span>
            <a
              href={`mailto:${inbox}`}
              className="contact__email-link"
            >
              {inbox}
            </a>
          </div>

          {/* Form State: Success or Form Fields */}
          {status === 'success' ? (
            <div className="contact__success-state" role="status">
              <div className="contact__success-badge">
                <span className="contact__success-check">✓</span>
                <span>MESSAGE SENT</span>
              </div>
              <h3 className="contact__success-title">Thank you, {sender}!</h3>
              <p className="contact__success-desc">
                Your message is on its way. I’ll reply to the email address you provided.
              </p>
              <div className="contact__success-actions">
                <button
                  type="button"
                  className="contact__reset-btn"
                  onClick={() => setStatus('idle')}
                >
                  <span>Send another message</span>
                </button>
                <a
                  href={`mailto:${inbox}`}
                  className="contact__direct-mailto"
                >
                  Write directly via email ↗
                </a>
              </div>
            </div>
          ) : (
            <form
              className="contact__form"
              method="post"
              onSubmit={handleSubmit}
              onChange={() => { if (status === 'error') setStatus('idle'); }}
              aria-busy={sending}
            >
              <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
              {/* Row 1: NAME & EMAIL */}
              <div className="contact__form-grid contact__form-grid--2col">
                <div className="contact__field">
                  <label htmlFor="lead-name" className="contact__field-label">
                    NAME
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    autoComplete="name"
                    pattern=".*\S.*"
                    maxLength={100}
                    disabled={sending}
                    className="contact__input"
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="lead-email" className="contact__field-label">
                    EMAIL
                  </label>
                  <input
                    id="lead-email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@company.com"
                    autoComplete="email"
                    inputMode="email"
                    pattern=".+@.+\..+"
                    maxLength={254}
                    disabled={sending}
                    className="contact__input"
                  />
                </div>
              </div>

              {/* Row 2: PHONE & REASON */}
              <div className="contact__form-grid contact__form-grid--split">
                <div className="contact__field">
                  <label htmlFor="lead-phone" className="contact__field-label">
                    PHONE
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={40}
                    disabled={sending}
                    className="contact__input"
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="lead-reason" className="contact__field-label">
                    REASON
                  </label>
                  <div className="contact__select-wrap">
                    <select
                      id="lead-reason"
                      name="reason"
                      disabled={sending}
                      className="contact__select"
                    >
                      <option value="Freelance project">Freelance project</option>
                      <option value="Role / Opportunity">Role / Opportunity</option>
                      <option value="Just saying hi">Just saying hi</option>
                    </select>
                    <svg
                      className="contact__select-arrow"
                      width="12"
                      height="12"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 5.5L7 9.5L11 5.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Row 3: MESSAGE */}
              <div className="contact__form-grid contact__form-grid--full">
                <div className="contact__field">
                  <label htmlFor="lead-message" className="contact__field-label">
                    MESSAGE
                  </label>
                  <input
                    id="lead-message"
                    name="message"
                    type="text"
                    required
                    placeholder="A few words"
                    pattern=".*\S.*"
                    maxLength={3000}
                    disabled={sending}
                    className="contact__input"
                  />
                </div>
              </div>

              {/* White Button Row + Helper text */}
              <div className="contact__submit-row">
                <button
                  type="submit"
                  disabled={sending}
                  className="contact__submit-btn"
                >
                  <span className="contact__submit-btn-text">
                    {sending ? 'Sending Details…' : 'Send Details'}
                  </span>
                  <svg
                    className="contact__submit-icon"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <g transform="rotate(0 8 8) translate(1.9 3.05) scale(0.41)">
                      <path d="M23.1099 10.9188C19.5082 8.73064 14.2988 4.0372 13.5814 0.0155222L15.9065 3.2973e-06C17.9701 4.66018 24.0697 10.0675 29.7806 10.9898L29.759 13.0893C24.3025 14.0138 17.8165 19.4278 15.9857 24.1101L13.6701 24.1367C13.9005 20.39 19.7218 15.2819 23.0571 13.1913L0.00959874 13.1691L5.90407e-07 10.9388L23.1099 10.9188Z" />
                    </g>
                  </svg>
                </button>

                <p className="contact__helper-note" aria-live="polite">
                  {sending ? 'Confirmation can take up to two minutes. No need to resend.' : 'I usually reply the same day.'}
                </p>
              </div>

              {status === 'error' && (
                <p role="alert">
                  Delivery couldn’t be confirmed. Your message may already be on its way. You can also{' '}
                  <a href={draft} className="contact__privacy-link">open it in your email app</a>.
                </p>
              )}

              <div className="contact__privacy-row">
                <p className="contact__privacy-note">
                  This form uses FormSubmit to email me. You can also{' '}
                  <a
                    href={`mailto:${inbox}`}
                    className="contact__privacy-link"
                  >
                    write directly
                  </a>.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion, reveal } from '../gsap.js';
import { profile } from '../data/profile.js';
import { askGemini, fallbackBrief } from '../data/aiClient.js';
import Magnetic from './Magnetic.jsx';

const WA_BASE = 'https://wa.me/919304012137?text=';
const BRIEF_EXAMPLES = [
  'AI chatbot for my clients',
  'Clinic booking app with WhatsApp reminders',
  'E-commerce store with Razorpay & admin CMS',
];

export default function Contact() {
  const root = useRef(null);
  const [idea, setIdea] = useState('');
  const [brief, setBrief] = useState('');
  const [busy, setBusy] = useState(false);

  const runBrief = async (raw) => {
    const q = raw.trim();
    if (!q || busy) return;
    setIdea(q);
    setBusy(true);
    setBrief('');
    try {
      await askGemini(q, 'brief', (partial) => setBrief(partial));
    } catch {
      setBrief(fallbackBrief(q));
    } finally {
      setBusy(false);
    }
  };

  const draftBrief = (e) => {
    e.preventDefault();
    runBrief(idea);
  };

  const whatsappBriefHref = brief
    ? `${WA_BASE}${encodeURIComponent(`Hi Aditya, here is a project brief:\n\n${brief}`)}`
    : profile.whatsapp;
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reduceMotion) return;
      // giant marquee, direction follows scroll direction
      const tw = gsap.to('.ct__marquee-in', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
      gsap.to({}, {
        scrollTrigger: {
          trigger: root.current, start: 'top bottom', end: 'bottom top',
          onUpdate: (self) => gsap.to(tw, { timeScale: self.direction * (1 + Math.min(Math.abs(self.getVelocity()) / 600, 3)), duration: 0.4, overwrite: true }),
        },
      });
      gsap.from('.ct__marquee', {
        yPercent: 40, opacity: 0, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
      });
      reveal('.ct__fade', { start: 'top 90%' }, root.current.querySelector('.ct__inner'));
      reveal('.ct__grid > div', { start: 'top 95%' }, root.current.querySelector('.ct__grid'));
      gsap.fromTo('.ct__glow', { scale: 0.5, opacity: 0 }, {
        scale: 1, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const phrase = (
    <>
      <span>Let’s build</span><em className="accent">something great</em><i>✦</i>
    </>
  );

  return (
    <section className="ct" id="contact" ref={root}>
      <div className="ct__glow" aria-hidden="true" />
      <div className="ct__marquee" aria-hidden="true">
        <div className="ct__marquee-in">{phrase}{phrase}{phrase}{phrase}</div>
      </div>

      <div className="wrap ct__inner">
        <span className="eyebrow mono ct__fade">(06) Let’s talk</span>
        <h2 className="ct__title ct__fade">Have a product in mind? Tell me about it.</h2>
        <p className="ct__sub ct__fade">
          Freelance builds, MVPs, rescue projects or a senior full-time role. I usually reply within a few hours.
        </p>
        <div className="ct__brief ct__fade">
          <div className="ct__brief-head">
            <span className="ct__brief-badge mono">✦ AI PROJECT BRIEF · GEMINI LIVE</span>
            <small>Type a rough idea — Gemini structures it for WhatsApp in seconds</small>
          </div>
          <form className="ct__brief-form" onSubmit={draftBrief}>
            <input
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. A clinic booking app with WhatsApp reminders and Razorpay"
              aria-label="Describe your project idea"
            />
            <button type="submit" className="btn btn--ink" disabled={busy || !idea.trim()} data-cursor="hover">
              {busy ? 'Drafting…' : '✦ Draft brief'}
            </button>
          </form>
          <div className="ct__brief-chips">
            {BRIEF_EXAMPLES.map((ex) => (
              <button type="button" key={ex} onClick={() => runBrief(ex)} disabled={busy} data-cursor="hover">
                {ex}
              </button>
            ))}
          </div>
          {brief && (
            <div className="ct__brief-out">
              <div className="ct__brief-lines">
                {brief.split(/\r?\n/).filter(Boolean).map((line, i) => {
                  const m = line.match(/^([^:]{2,28}):\s*(.+)$/);
                  return (
                    <div key={i} className="ct__brief-line">
                      {m ? <><strong>{m[1]}:</strong> <span>{m[2]}</span></> : line}
                    </div>
                  );
                })}
              </div>
              <a className="btn btn--accent" href={whatsappBriefHref} target="_blank" rel="noreferrer" data-cursor="hover">
                Send brief on WhatsApp <span aria-hidden>→</span>
              </a>
            </div>
          )}
        </div>

        <div className="ct__ctas ct__fade">
          <Magnetic>
            <a className="btn btn--accent btn--xl" href={profile.whatsapp} target="_blank" rel="noreferrer" data-cursor="hover">
              WhatsApp me <span aria-hidden>→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn--ghost btn--xl" href={`mailto:${profile.email}`} data-cursor="hover">Email</a>
          </Magnetic>
          <Magnetic>
            <a className="btn btn--ghost btn--xl" href={profile.resume} download data-cursor="hover">Resume ↓</a>
          </Magnetic>
        </div>
        <div className="ct__grid">
          <div><small className="mono">Email</small><a href={`mailto:${profile.email}`} data-cursor="hover">{profile.email}</a></div>
          <div><small className="mono">Phone / WhatsApp</small><a href={profile.phoneHref} data-cursor="hover">{profile.phone}</a></div>
          <div><small className="mono">Based in</small><span>{profile.location}</span></div>
        </div>
      </div>
      <footer className="foot wrap mono">
        <span>© 2026 {profile.name}</span>
        <span>Full-Stack & AI · 4+ yrs shipping real products</span>
        <a href="#top" data-cursor="hover" onClick={(e) => { e.preventDefault(); window.__lenis ? window.__lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Back to top ↑</a>
      </footer>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, revealHeading } from '../gsap.js';
import { capabilities, tech } from '../data/profile.js';

export default function Capabilities() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.cap__head'));
      if (reduceMotion) return;
      gsap.utils.toArray('.marquee__row').forEach((row, i) => {
        const [from, to] = i % 2 ? [-50, 0] : [0, -50];
        const tw = gsap.fromTo(row, { xPercent: from }, { xPercent: to, duration: 45, ease: 'none', repeat: -1 });
        // speed up briefly with scroll velocity
        gsap.to({}, {
          scrollTrigger: {
            trigger: '.marquee', start: 'top bottom', end: 'bottom top',
            onUpdate: (self) => {
              const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
              gsap.to(tw, { timeScale: 1 + v, duration: 0.3, overwrite: true });
              gsap.to(tw, { timeScale: 1, duration: 1.2, delay: 0.3 });
            },
          },
        });
      });
      gsap.from('.cap', {
        y: 60, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: '.cap__grid', start: 'top 88%', once: true },
      });
      gsap.from('.cap__icon', {
        scale: 0, rotate: -120, duration: 1.2, ease: 'back.out(1.8)', stagger: 0.1,
        scrollTrigger: { trigger: '.cap__grid', start: 'top 80%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const row = [...tech, ...tech];
  return (
    <section className="capw" id="stack" ref={root}>
      <div className="wrap">
        <div className="cap__head">
          <span className="eyebrow mono"><span className="mask"><span className="reveal">(04) What I bring</span></span></span>
          <h2 className="h2">
            <span className="mask"><span className="reveal">One developer,</span></span>
            <span className="mask"><span className="reveal"><em>the whole product.</em></span></span>
          </h2>
        </div>
        <div className="cap__grid">
          {capabilities.map((c) => (
            <div className="cap" key={c.no}>
              <span className="cap__icon" aria-hidden="true">{c.icon}</span>
              <span className="mono">{c.no}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="marquee" aria-label="Tech stack">
        <div className="marquee__row">{row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
        <div className="marquee__row marquee__row--alt">{row.slice().reverse().map((t, i) => <span key={i}>{t}<i>✦</i></span>)}</div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, revealHeading } from '../gsap.js';
import { experience } from '../data/profile.js';

export default function Timeline() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.tl__head'));
      if (reduceMotion) return;
      gsap.fromTo('.tl__line i', { scaleY: 0 }, {
        scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '.tl__list', start: 'top 70%', end: 'bottom 60%', scrub: true },
      });
      gsap.utils.toArray('.tl__item').forEach((el) => {
        gsap.from(el, {
          x: 40, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="tl wrap" id="experience" ref={root}>
      <div className="tl__head">
        <span className="eyebrow mono"><span className="mask"><span className="reveal">(05) Experience</span></span></span>
        <h2 className="h2">
          <span className="mask"><span className="reveal">4+ years of</span></span>
          <span className="mask"><span className="reveal"><em>shipping for clients.</em></span></span>
        </h2>
      </div>
      <div className="tl__list">
        <div className="tl__line" aria-hidden="true"><i /></div>
        {experience.map((e) => (
          <div className="tl__item" key={e.company}>
            <span className="tl__period mono">{e.period}</span>
            <div>
              <h3>{e.company}</h3>
              <span className="tl__role">{e.role} · {e.place}</span>
              <p>{e.text}</p>
            </div>
          </div>
        ))}
        <div className="tl__item tl__item--edu">
          <span className="tl__period mono">Education</span>
          <div>
            <h3>BBA, IIBM Patna · Full-Stack MERN, Masai School</h3>
            <span className="tl__role">Business sense + engineering depth: I talk to founders, not just tickets.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

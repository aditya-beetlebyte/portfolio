import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, revealHeading } from '../gsap.js';
import { aiWork } from '../data/profile.js';

export default function AiWork() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.aiw__head'));
      if (reduceMotion) return;
      gsap.from('.aiw__card', {
        y: 50, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: '.aiw__grid', start: 'top 88%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="aiw wrap" id="ai" ref={root}>
      <div className="aiw__head">
        <span className="eyebrow mono"><span className="mask"><span className="reveal">(03) AI in production</span></span></span>
        <h2 className="h2">
          <span className="mask"><span className="reveal">Models inside</span></span>
          <span className="mask"><span className="reveal"><em>real products.</em></span></span>
        </h2>
        <p className="aiw__lead">
          Vayparindia is the latest example: tariff PDFs become verified HS rows, product search uses embeddings,
          and an HSN agent researches duty and policy when the book does not have the answer.
        </p>
      </div>
      <div className="aiw__grid">
        {aiWork.map((item) => (
          <article className="aiw__card" key={item.no}>
            <span className="mono">{item.no}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

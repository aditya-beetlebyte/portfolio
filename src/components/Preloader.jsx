import { useEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../gsap.js';

export default function Preloader({ onDone }) {
  const root = useRef(null);
  const count = useRef(null);

  useEffect(() => {
    if (reduceMotion) {
      onDone();
      return;
    }
    const ctx = gsap.context(() => {
      const n = { v: 0 };
      const counter = count.current;
      const tl = gsap.timeline({ onComplete: onDone });
      tl.from('.pre__mark span', { yPercent: 110, duration: 0.7, ease: 'expo.out', stagger: 0.06 })
        .to(n, {
          v: 100,
          duration: 1,
          ease: 'power2.inOut',
          onUpdate: () => { counter.textContent = String(Math.round(n.v)).padStart(3, '0'); },
        }, 0.1)
        .to('.pre__bar i', { scaleX: 1, duration: 1, ease: 'power2.inOut' }, 0.1)
        .to('.pre__inner', { yPercent: -20, opacity: 0, duration: 0.45, ease: 'power3.in' })
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.8, ease: 'expo.inOut' }, '-=0.15');
    }, root);
    return () => ctx.revert();
  }, [onDone]);

  return (
    <div className="pre" ref={root}>
      <div className="pre__inner">
        <div className="pre__mark"><span>Aditya</span> <span><em>Raj</em></span></div>
        <div className="pre__bar"><i /></div>
        <div className="pre__meta">
          <span>Full-stack + AI developer</span>
          <span className="mono" ref={count}>000</span>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reduceMotion, revealHeading } from '../gsap.js';
import { featured } from '../data/projects.js';
import Mock from './Mock.jsx';
import InteractivePreview from './InteractivePreview.jsx';

export const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function Visual({ p }) {
  if (p.mock) return <div className="fw__visual" style={{ '--tint': p.tint, '--brand': p.color }}><Mock type={p.mock} /></div>;
  return (
    <div className={`fw__visual fw__visual--shots ${p.phones ? 'has-phones' : ''}`} style={{ '--tint': p.tint, '--brand': p.color }}>
      <figure className="browser">
        <div className="browser__bar"><i /><i /><i /><span>{p.link ? host(p.link) : p.name.toLowerCase()}</span></div>
        <img src={p.shots[0]} alt={`${p.name} homepage`} loading="lazy" />
      </figure>
      {p.phones ? (
        <div className="phones">
          {p.phones.map((src, i) => (
            <figure className="phone" key={src} style={{ '--i': i }}>
              <img src={src} alt={`${p.name} app screen ${i + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      ) : p.shots[1] && (
        <figure className="browser browser--sub">
          <img src={p.shots[1]} alt={`${p.name} feature screen`} loading="lazy" />
        </figure>
      )}
    </div>
  );
}

export default function FeaturedWork({ onOpen, onAskProject, onPreview }) {
  const root = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.fw__head'));
      if (reduceMotion) return;

      const panels = gsap.utils.toArray('.fw__panel');

      // One intro timeline per panel, played when the panel actually comes on screen.
      // (Measured with getBoundingClientRect, so it works for the pinned horizontal
      // track, for fast scrolling and on reload mid-page: nothing can stay hidden.)
      const intros = panels.map((panel) => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
        tl.from(panel.querySelector('.fw__num'), { yPercent: 40, opacity: 0, duration: 1.4 }, 0)
          .from(panel.querySelectorAll('.fw__info > *'), { y: 50, opacity: 0, duration: 1, stagger: 0.06 }, 0.05)
          .fromTo(panel.querySelector('.fw__visual'),
            { clipPath: 'inset(14% 14% 14% 14% round 28px)', scale: 0.9 },
            { clipPath: 'inset(0% 0% 0% 0% round 20px)', scale: 1, duration: 1.4, clearProps: 'clipPath,scale' }, 0)
          .from(panel.querySelectorAll('.phone'), { y: 140, rotate: 0, opacity: 0, duration: 1.3, stagger: 0.1 }, 0.25)
          .from(panel.querySelectorAll('.browser--sub'), { x: 80, opacity: 0, duration: 1.2 }, 0.3);
        return tl;
      });
      let done = false;
      const check = () => {
        if (done) return;
        done = intros.every((t) => t.progress() > 0);
        const vw = window.innerWidth; const vh = window.innerHeight;
        panels.forEach((panel, i) => {
          if (intros[i].progress() > 0) return;
          const r = panel.getBoundingClientRect();
          if (r.left < vw && r.right > 0 && r.top < vh * 0.85 && r.bottom > 0) intros[i].play();
        });
      };

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const dist = () => track.current.scrollWidth - window.innerWidth;
        const tween = gsap.to(track.current, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.fw__pin',
            start: 'top top',
            end: () => '+=' + dist(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set('.fw__progress i', { scaleX: self.progress });
              const idx = Math.round(self.progress * (featured.length - 1)) + 1;
              const el = root.current.querySelector('.fw__counter b');
              if (el) el.textContent = String(idx).padStart(2, '0');
            },
          },
        });
        // gentle parallax of phones and big numbers inside the moving track
        panels.forEach((panel) => {
          gsap.fromTo(panel.querySelectorAll('.phones'), { yPercent: 12 }, {
            yPercent: -12, ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          });
          gsap.fromTo(panel.querySelector('.fw__num'), { xPercent: 40 }, {
            xPercent: -20, ease: 'none',
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
          });
        });
        gsap.ticker.add(check);
        return () => gsap.ticker.remove(check);
      });
      mm.add('(max-width: 1023px)', () => {
        const scroller = track.current;
        const counter = root.current.querySelector('.fw__counter b');
        const bar = root.current.querySelector('.fw__progress i');
        const sync = () => {
          const mid = scroller.scrollLeft + scroller.clientWidth / 2;
          let active = 0;
          let nearest = Infinity;
          panels.forEach((panel, i) => {
            const center = panel.offsetLeft + panel.offsetWidth / 2;
            const dist = Math.abs(center - mid);
            const closeness = 1 - Math.min(dist / (panel.offsetWidth * 0.85), 1);
            gsap.to(panel, { scale: 0.9 + closeness * 0.1, duration: 0.45, overwrite: 'auto', ease: 'power3.out' });
            if (dist < nearest) {
              nearest = dist;
              active = i;
            }
            if (closeness > 0.72 && intros[i].progress() === 0) intros[i].play();
          });
          if (counter) counter.textContent = String(active + 1).padStart(2, '0');
          if (bar) gsap.set(bar, { scaleX: panels.length > 1 ? active / (panels.length - 1) : 1 });
        };
        scroller.addEventListener('scroll', sync, { passive: true });
        sync();
        const hint = root.current.querySelector('.fw__hint');
        const arrow = hint?.querySelector('.fw__hint-arrow');
        if (arrow && !reduceMotion) {
          gsap.to(arrow, { x: 7, duration: 0.55, ease: 'power1.inOut', yoyo: true, repeat: -1 });
        }
        let nudging = true;
        if (!reduceMotion) {
          gsap.to(scroller, {
            scrollLeft: Math.min(72, scroller.scrollWidth * 0.08),
            duration: 0.55, ease: 'power2.inOut', yoyo: true, repeat: 1, delay: 0.35,
            onComplete: () => { nudging = false; },
          });
        } else {
          nudging = false;
        }
        const hideHint = () => {
          if (nudging || scroller.scrollLeft < 24 || !hint) return;
          gsap.to(hint, { autoAlpha: 0, duration: 0.3, onComplete: () => hint.remove() });
          scroller.removeEventListener('scroll', hideHint);
        };
        scroller.addEventListener('scroll', hideHint, { passive: true });
        return () => {
          scroller.removeEventListener('scroll', sync);
          scroller.removeEventListener('scroll', hideHint);
        };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="fw" id="work" ref={root}>
      <div className="fw__head wrap">
        <span className="eyebrow mono"><span className="mask"><span className="reveal">(01) Selected work</span></span></span>
        <h2 className="h2">
          <span className="mask"><span className="reveal">Flagship products,</span></span>
          <span className="mask"><span className="reveal"><em>including AI builds.</em></span></span>
        </h2>
      </div>

      <div className="fw__pin">
        <div className="fw__counter mono" aria-hidden="true"><b>01</b> / {String(featured.length).padStart(2, '0')}</div>
        <div className="fw__track" ref={track}>
          {featured.map((p, i) => (
            <article className="fw__panel" key={p.id} style={{ '--brand': p.color, '--tint': p.tint }}>
              <span className="fw__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="fw__info">
                <span className="fw__cat mono"><i />{p.category} · {p.year}</span>
                <h3 className="fw__name">{p.name}</h3>
                <p className="fw__hook">{p.hook}</p>
                <ul className="fw__wins">
                  {p.wins.map((w) => <li key={w}>{w}</li>)}
                </ul>
                <div className="chips">{p.stack.slice(0, 5).map((s) => <span key={s}>{s}</span>)}</div>
                <div className="fw__actions">
                  <button className="btn btn--brand" onClick={() => onOpen(p)} data-cursor="hover">
                    Case study <span aria-hidden>→</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => onAskProject?.(`Give a complete brief of ${p.name} in structured pointers: what it is, role, major functionalities, minor functionalities, stack, and link.`)}
                    data-cursor="hover"
                  >
                    ✦ Ask AI
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => onPreview?.(p)}
                    data-cursor="hover"
                  >
                    ▷ Live preview
                  </button>
                  {p.link ? (
                    <a className="fw__link" href={p.link} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="Visit">
                      {host(p.link)} <span aria-hidden>↗</span>
                    </a>
                  ) : (
                    <span className="fw__link fw__link--off mono">Private · demo on request</span>
                  )}
                </div>
              </div>
              {p.mock ? (
                <div className="fw__visualbtn fw__visualbtn--live">
                  <div className="fw__visual" style={{ '--tint': p.tint, '--brand': p.color }}>
                    <InteractivePreview id={p.id} />
                  </div>
                </div>
              ) : (
                <button className="fw__visualbtn" onClick={() => onOpen(p)} data-cursor="view" data-cursor-label="Open" aria-label={`Open ${p.name} case study`}>
                  <Visual p={p} />
                </button>
              )}
            </article>
          ))}
        </div>
        <p className="fw__hint mono">Swipe <i className="fw__hint-arrow" aria-hidden="true">→</i> more projects</p>
        <div className="fw__progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

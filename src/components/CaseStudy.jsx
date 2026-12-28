import { useEffect, useRef } from 'react';
import { gsap, reduceMotion } from '../gsap.js';
import { host, Visual } from './FeaturedWork.jsx';

export default function CaseStudy({ project: p, onClose, onAskProject, onPreview }) {
  const root = useRef(null);
  const closing = useRef(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (reduceMotion) return onClose();
    gsap.timeline({ onComplete: onClose })
      .to('.cs__panel', { xPercent: 100, duration: 0.6, ease: 'expo.in' })
      .to('.cs__overlay', { opacity: 0, duration: 0.3 }, '-=0.3');
  };

  useEffect(() => {
    window.__lenis?.stop();
    document.documentElement.classList.add('cs-open');
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    root.current.querySelector('.cs__close').focus({ preventScroll: true });

    const ctx = gsap.context(() => {
      if (reduceMotion) return;
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.cs__overlay', { opacity: 0, duration: 0.5 })
        .from('.cs__panel', { xPercent: 100, duration: 1 }, 0)
        .from('.cs__hero', { clipPath: 'inset(0 0 100% 0)', duration: 1.1 }, 0.25)
        .from('.cs__body > *', { y: 40, opacity: 0, duration: 0.9, stagger: 0.05 }, 0.4);
    }, root);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('cs-open');
      window.__lenis?.start();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const gallery = [...(p.shots || []), ...(p.phones || [])];
  const full = p.features || p.wins;

  return (
    <div className="cs" ref={root} role="dialog" aria-modal="true" aria-label={`${p.name} case study`}>
      <div className="cs__overlay" onClick={close} />
      <aside className="cs__panel" style={{ '--brand': p.color || 'var(--accent)', '--tint': p.tint || 'var(--bg-2)' }} data-lenis-prevent>
        <button className="cs__close" onClick={close} data-cursor="hover" aria-label="Close">
          <span>Close</span> ✕
        </button>

        <div className="cs__hero">
          {p.color ? <Visual p={p} /> : p.shot ? (
            <div className="fw__visual fw__visual--shots" style={{ '--tint': 'var(--bg-2)' }}>
              <figure className="browser">
                <div className="browser__bar"><i /><i /><i /><span>{p.link ? host(p.link) : p.name.toLowerCase()}</span></div>
                <img src={p.shot} alt={`${p.name} screenshot`} />
              </figure>
            </div>
          ) : null}
        </div>

        <div className="cs__body">
          <span className="fw__cat mono"><i />{p.category} · {p.year}</span>
          <h2 className="cs__title">{p.name}</h2>
          <p className="cs__overview">{p.overview || p.hook}</p>

          <dl className="cs__facts">
            {p.role && <div><dt className="mono">My role</dt><dd>{p.role}</dd></div>}
            {p.platform && <div><dt className="mono">Deliverables</dt><dd>{p.platform}</dd></div>}
            <div><dt className="mono">Stack</dt><dd>{Array.isArray(p.stack) ? p.stack.join(' · ') : p.stack}</dd></div>
            <div><dt className="mono">Status</dt><dd>{p.link ? 'Live' : 'Private client (demo on request)'}</dd></div>
          </dl>

          <h3 className="cs__h3">What I built</h3>
          <ol className="cs__features">
            {full.map((f, i) => <li key={f}><span className="mono">{String(i + 1).padStart(2, '0')}</span>{f}</li>)}
          </ol>

          {gallery.length > 1 && (
            <>
              <h3 className="cs__h3">Screens</h3>
              <div className="cs__gallery">
                {gallery.map((src) => (
                  <img key={src} src={src} alt={`${p.name} screen`} loading="lazy" className={src.includes('-app') ? 'is-phone' : ''} />
                ))}
              </div>
            </>
          )}

          <div className="cs__cta">
            {p.link && (
              <a className="btn btn--accent" href={p.link} target="_blank" rel="noreferrer" data-cursor="hover">
                Visit {host(p.link)} <span aria-hidden>↗</span>
              </a>
            )}
            {(p.link || p.mock || p.shots?.length || p.shot) && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => { close(); setTimeout(() => onPreview?.(p), 350); }}
                data-cursor="hover"
              >
                ▷ Live preview
              </button>
            )}
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => {
                const prompt = `Give a complete brief of ${p.name} in structured pointers: what it is, role, major functionalities, minor functionalities, stack, and link.`;
                close();
                setTimeout(() => onAskProject?.(prompt), 350);
              }}
              data-cursor="hover"
            >
              ✦ Ask AI about this project
            </button>
            <a className="btn btn--ghost" href="#contact" onClick={(e) => { e.preventDefault(); close(); setTimeout(() => window.__lenis ? window.__lenis.scrollTo('#contact') : document.querySelector('#contact').scrollIntoView(), 700); }} data-cursor="hover">
              Build something similar
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

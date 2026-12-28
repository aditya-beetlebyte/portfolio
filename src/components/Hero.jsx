import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion } from '../gsap.js';
import { profile } from '../data/profile.js';
import Magnetic from './Magnetic.jsx';
import { scrollTo } from './Nav.jsx';

const clients = ['Vayparindia', 'AmbAnaX', 'DriveLabs', 'Simply Lawgic', 'NKCPL', 'FNP · Qatar & KSA', 'Ravi Band', 'Meluha Foods'];

function useIST() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const time = useIST();

  useEffect(() => {
    if (!ready || reduceMotion) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero__intro', { y: 20, opacity: 0, duration: 1 })
        .from('.line__in', { yPercent: 110, duration: 1.2, stagger: 0.08 }, 0.1)
        .from('.hero__fade', { y: 24, opacity: 0, duration: 1, stagger: 0.08, ease: 'power3.out' }, 0.45)
        .from('.stage__browser', { y: 80, opacity: 0, rotateX: 12, duration: 1.5 }, 0.25)
        .from('.stage__mini', { y: 120, opacity: 0, rotate: 0, duration: 1.4 }, 0.45)
        .from('.stage__chip', { scale: 0.6, opacity: 0, duration: 1, stagger: 0.12, ease: 'back.out(1.6)' }, 0.8)
        .from('.clients__item', { y: 16, opacity: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' }, 0.9);

      // chips float gently
      gsap.utils.toArray('.stage__chip').forEach((c, i) => {
        gsap.to(c, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
      });

      // pointer parallax on the stage layers (desktop only)
      if (window.matchMedia('(pointer: fine)').matches) {
        const stage = root.current.querySelector('.stage');
        const layers = [
          ['.stage__browser', 10],
          ['.stage__mini', 22],
          ['.stage__chips', 34],
        ].map(([sel, d]) => [gsap.quickTo(stage.querySelector(sel), 'x', { duration: 0.8, ease: 'power3' }), gsap.quickTo(stage.querySelector(sel), 'y', { duration: 0.8, ease: 'power3' }), d]);
        const move = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach(([qx, qy, d]) => { qx(nx * d); qy(ny * d); });
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
      }
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // scroll-out (separate so it never fights the intro): whole stage eases back
  useEffect(() => {
    if (reduceMotion) return;
    const ctx = gsap.context(() => {
      gsap.to('.stage__inner', {
        y: -60, scale: 0.96, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero__orb', {
        yPercent: -25, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      const mm = gsap.matchMedia();
      mm.add('(max-width: 1023px)', () => {
        gsap.fromTo('.stage__browser', { y: 16 }, {
          y: -8, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom top', scrub: 0.6 },
        });
        gsap.fromTo('.stage__mini', { y: 24 }, {
          y: -6, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom top', scrub: 0.6 },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero__orb" aria-hidden="true" />

      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__intro">
            <i className="live" />
            <span>
              <strong>Hi, I’m {profile.name}</strong>
              <em>Full-stack + AI developer · {profile.years} yrs</em>
            </span>
          </div>

          <h1 className="hero__title">
            <span className="line"><span className="line__in">I build web products</span></span>
            <span className="line"><span className="line__in">with AI that ship fast</span></span>
            <span className="line"><span className="line__in">and <em className="accent">scale</em> with you.</span></span>
          </h1>

          <p className="hero__pitch hero__fade">{profile.pitch}</p>

          <div className="hero__ctas hero__fade">
            <Magnetic>
              <a className="btn btn--accent" href="#contact" onClick={scrollTo('#contact')} data-cursor="hover">
                Start a project <span aria-hidden>→</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--ghost" href="#work" onClick={scrollTo('#work')} data-cursor="hover">
                View my work
              </a>
            </Magnetic>
          </div>

          <div className="hero__meta hero__fade mono">
            <span>Munger, IN · {time} IST</span>
            <span>Replies within a few hours</span>
          </div>
        </div>

        <div className="stage" aria-hidden="true">
          <div className="stage__inner">
            <figure className="stage__browser">
              <div className="browser__bar"><i /><i /><i /><span>vayparindia · AI tariff search</span></div>
              <img src="shots/vayparindia-web.webp" alt="" />
            </figure>
            <figure className="stage__mini">
              <div className="browser__bar"><i /><i /><i /><span>HSN agent</span></div>
              <img src="shots/vayparindia-hsn.webp" alt="" />
            </figure>
            <div className="stage__chips">
              <div className="stage__chip stage__chip--a">
                <b>16+</b><span>products live</span>
              </div>
              <div className="stage__chip stage__chip--b">
                <i className="live" /><span>AI · HSN research agent</span>
              </div>
              <div className="stage__chip stage__chip--c">
                <b>4+</b><span>years shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="clients">
        <span className="clients__label mono">Selected clients</span>
        <ul className="clients__list">
          {clients.map((c) => <li className="clients__item" key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  );
}

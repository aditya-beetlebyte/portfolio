import { useEffect, useRef } from 'react';
import { gsap, reduceMotion, revealHeading } from '../gsap.js';

const industries = ['Healthcare', 'Ed-tech', 'Trade', 'Real estate', 'Travel', 'E-commerce', 'Logistics'];
const integrations = ['Gemini', 'Claude', 'Razorpay', 'PhonePe', 'Twilio', 'Agora', 'Zoho', 'FCM', 'AWS', 'GCS', 'R2', 'Shopify'];

function Count({ to, decimals = 0, suffix = '' }) {
  return (
    <span className="count" data-to={to} data-dec={decimals}>
      <b>{to.toFixed(decimals)}</b><i>{suffix}</i>
    </span>
  );
}

export default function Stats() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.bento__head'));
      if (reduceMotion) return;
      gsap.from('.tile', {
        y: 60, opacity: 0, scale: 0.96, duration: 1.1, stagger: 0.08, ease: 'expo.out',
        scrollTrigger: { trigger: '.bento__grid', start: 'top 85%', once: true },
      });
      gsap.utils.toArray('.count').forEach((el) => {
        const b = el.querySelector('b');
        const to = +el.dataset.to; const dec = +el.dataset.dec;
        const o = { v: 0 };
        b.textContent = (0).toFixed(dec);
        gsap.to(o, {
          v: to, duration: 2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          onUpdate: () => { b.textContent = o.v.toFixed(dec); },
        });
      });
      gsap.from('.tile__chips span', {
        y: 16, opacity: 0, duration: 0.6, stagger: 0.03,
        scrollTrigger: { trigger: '.bento__grid', start: 'top 70%', once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="bento wrap" ref={root}>
      <div className="bento__head">
        <span className="eyebrow mono"><span className="mask"><span className="reveal">(00) At a glance</span></span></span>
      </div>
      <div className="bento__grid">
        <div className="tile tile--a">
          <Count to={4} suffix="+" />
          <p>Years building and shipping production software for real clients.</p>
        </div>
        <div className="tile tile--b">
          <Count to={16} suffix="+" />
          <p>Client products live on the web and app stores.</p>
        </div>
        <div className="tile tile--c">
          <small className="mono">Industries</small>
          <div className="tile__chips">{industries.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
        <div className="tile tile--d">
          <small className="mono">Right now</small>
          <h3>Full-stack + AI <em>@ BettleByte</em></h3>
          <p>Open to freelance projects and senior full-time roles, remote or on-site.</p>
        </div>
        <div className="tile tile--e">
          <small className="mono"><Count to={12} suffix="+" /> integrations shipped</small>
          <div className="tile__chips">{integrations.map((x) => <span key={x}>{x}</span>)}</div>
        </div>
        <div className="tile tile--f">
          <small className="mono">End to end</small>
          <ul>
            <li>Backend & APIs</li>
            <li>Web frontends</li>
            <li>AI pipelines</li>
            <li>Admin & CMS</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

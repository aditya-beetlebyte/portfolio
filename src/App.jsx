import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reduceMotion } from './gsap.js';
import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import FeaturedWork from './components/FeaturedWork.jsx';
import WorkList from './components/WorkList.jsx';
import Capabilities from './components/Capabilities.jsx';
import AiWork from './components/AiWork.jsx';
import Timeline from './components/Timeline.jsx';
import Contact from './components/Contact.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import AskAi from './components/AskAi.jsx';
import LivePreviewModal from './components/LivePreviewModal.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  const finishLoading = useCallback(() => setReady(true), []);
  const [project, setProject] = useState(null);
  const [previewProject, setPreviewProject] = useState(null);
  const [askRequest, setAskRequest] = useState(null);
  const open = useCallback((p) => setProject(p), []);
  const openPreview = useCallback((p) => setPreviewProject(p), []);
  const askAbout = useCallback((prompt) => setAskRequest({ id: Date.now(), prompt }), []);

  useEffect(() => {
    if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready);
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  // Layout can shift after web fonts and images load: re-measure every trigger.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    let t;
    const onImg = (e) => { if (e.target.tagName === 'IMG') { clearTimeout(t); t = setTimeout(refresh, 200); } };
    document.addEventListener('load', onImg, true);
    return () => { window.removeEventListener('load', refresh); document.removeEventListener('load', onImg, true); };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      {!ready && <Preloader onDone={finishLoading} />}
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} />
        <Stats />
        <FeaturedWork onOpen={open} onAskProject={askAbout} onPreview={openPreview} />
        <WorkList onOpen={open} />
        <AiWork />
        <Capabilities />
        <Timeline />
        <Contact />
      </main>
      <AskAi request={askRequest} />
      {project && <CaseStudy key={project.name} project={project} onClose={() => setProject(null)} onAskProject={askAbout} onPreview={openPreview} />}
      {previewProject && <LivePreviewModal key={previewProject.id} project={previewProject} onClose={() => setPreviewProject(null)} />}
    </>
  );
}

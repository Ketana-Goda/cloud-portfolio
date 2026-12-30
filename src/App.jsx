import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { makeAllClouds } from './cloudTexture.js';
import Portfolio from './Portfolio.jsx';
import { students } from './students.js';

gsap.registerPlugin(ScrollTrigger);

// The URL hash (#thunder) records which portfolio is open, so browser Back works
const fromHash = () => Object.keys(students).find((k) => `#${k.toLowerCase()}` === window.location.hash);

export default function App() {
  const root = useRef(null);
  const clouds = useMemo(makeAllClouds, []);

  const [active, setActive] = useState(fromHash);
  const origin = useRef('50% 50%');

  useEffect(() => {
    const sync = () => setActive(fromHash());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  // Keep keyboard focus out of the cloud page while a portfolio covers it
  useEffect(() => { root.current.inert = Boolean(active); }, [active]);

  const openPortfolio = (name, event) => {
    origin.current = event.clientX ? `${event.clientX}px ${event.clientY}px` : '50% 50%';
    window.history.pushState({ fromClouds: true }, '', `#${name.toLowerCase()}`);
    setActive(name);
  };

  const backToClouds = () => {
    if (window.history.state?.fromClouds) return window.history.back();
    // Opened from a direct link: go straight to the cloud selection screen
    window.history.replaceState(null, '', window.location.pathname);
    setActive(undefined);
    window.scrollTo(0, document.documentElement.scrollHeight);
  };

  useLayoutEffect(() => {
    const media = gsap.matchMedia(root);
    const ctx = gsap.context(() => {
      // Scale at which the cloud's solid middle is wider and taller than the screen
      const coverScale = () => {
        const cloud = root.current.querySelector('.hero img');
        return Math.max(window.innerWidth / (cloud.offsetWidth * 0.3),
                        window.innerHeight / (cloud.offsetHeight * 0.3));
      };

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.journey', start: 'top top', end: '+=450%',
          pin: true, scrub: 1, invalidateOnRefresh: true,
        },
      });

      // Stage 1: fly into the cloud
      tl.to('.title', { yPercent: -180, scale: 1.15, autoAlpha: 0, duration: 1.4 }, 0)
        .to('.hero-zoom', { scale: coverScale, duration: 5, ease: 'power2.in' }, 0)
        .to('.passer', {
          x: (i) => (i % 2 ? 1 : -1) * window.innerWidth * 0.8,
          y: (i) => (i < 2 ? -1 : 1) * window.innerHeight * 0.5,
          scale: 5, duration: 3.6, ease: 'power2.in', stagger: 0.2,
        }, 0.6)
        .fromTo('.mist', { scale: 0 }, { scale: 2.4, duration: 2, ease: 'power1.in' }, 3.2)
        // Screen is fully white here, so the worlds can be swapped unseen
        .set('.veil', { autoAlpha: 1 }, 5.2)
        .set(['.day', '.hero', '.passer', '.mist', '.title'], { autoAlpha: 0 }, 5.21)
        .set('.world', { autoAlpha: 1 }, 5.21)
        // Stage 2: the mist opens from the middle
        .fromTo('.veil', { '--hole': '-35vmax' }, { '--hole': '80vmax', duration: 3 }, 5.6)
        .fromTo('.bank', { xPercent: 0, scale: 1.6, autoAlpha: 1 },
          { xPercent: (i) => (i ? 120 : -120), scale: 2.4, autoAlpha: 0, duration: 3, ease: 'power1.in' }, 5.6)
        .fromTo('.emerge', { scale: 0.3, y: 120, autoAlpha: 0 },
          { scale: 1, y: 0, autoAlpha: 1, duration: 2, stagger: 0.18, ease: 'power2.out' }, 6.2)
        .to({}, { duration: 0.8 }); // a moment to rest at the end
    }, root);

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.bob').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 16 : -16, x: i % 3 ? 7 : -7,
          duration: 3 + (i % 4) * 0.6, delay: i * 0.25,
          repeat: -1, yoyo: true, ease: 'sine.inOut',
        });
      });
    });

    return () => { media.revert(); ctx.revert(); };
  }, []);

  return (
    <>
    <main ref={root}>
      <section className="journey">
        <div className="day" />

        <div className="world">
          <div className="stars" />
          <h2 className="sr-only">Choose a cloud</h2>
          {clouds.choices.map(({ name, src }) => (
            <div key={name} className={`slot ${name.toLowerCase()}`}>
              <div className="emerge">
                <button type="button" className="choice" aria-label={name}
                  onClick={(e) => openPortfolio(name, e)}>
                  <span className="bob">
                    <img src={src} alt="" />
                    {name === 'Thunder' && <span className="bolt" />}
                    {name === 'Nimbus' && <span className="rain" />}
                  </span>
                  <span className="name">{name}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <h1 className="title">A World Above the Clouds</h1>
        <div className="hero">
          <div className="hero-zoom">
            <div className="bob"><img src={clouds.hero} alt="A large fluffy white cloud" /></div>
          </div>
        </div>
        {[0, 1, 2, 3].map((i) => <img key={i} className={`passer p${i}`} src={clouds.puff} alt="" />)}
        <div className="mist" />
        <div className="veil">
          <img className="bank left" src={clouds.puff} alt="" />
          <img className="bank right" src={clouds.hero} alt="" />
        </div>
      </section>
    </main>
    {active && (
      <Portfolio key={active} student={students[active]} origin={origin.current} onBack={backToClouds}
        cloud={clouds.choices.find((c) => c.name === active).src} />
    )}
    </>
  );
}

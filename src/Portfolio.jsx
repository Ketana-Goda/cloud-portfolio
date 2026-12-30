import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './portfolio.css';

const Section = ({ title, className = '', children }) => (
  <section className={`pf-section ${className}`}><h2>{title}</h2>{children}</section>
);

export default function Portfolio({ student: s, cloud, origin, onBack }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    el.focus();
    const media = gsap.matchMedia(el);
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(el, { clipPath: `circle(0% at ${origin})` },
        { clipPath: `circle(150% at ${origin})`, duration: 0.9, ease: 'power2.inOut', clearProps: 'clipPath' });
      gsap.utils.toArray('.pf-section').forEach((section) => {
        gsap.from(section.children, {
          y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out',
          scrollTrigger: { trigger: section, scroller: el, start: 'top 85%' },
        });
      });
      gsap.to('.pf-drift', {
        yPercent: -90, ease: 'none',
        scrollTrigger: { trigger: '.pf-content', scroller: el, start: 'top top', end: 'bottom bottom', scrub: 1 },
      });
    });
    return () => media.revert();
  }, []);

  const interests = (
    <Section title={s.heading} className={`pf-interests pf-${s.motif}`}>
      <ul>{s.interests.map((item) => <li key={item}>{item}</li>)}</ul>
    </Section>
  );

  return (
    <div ref={root} className="pf" tabIndex={-1} role="dialog" aria-label={`${s.name}'s portfolio`}
      style={{ '--top': s.sky[0], '--mid': s.sky[1], '--low': s.sky[2], '--accent': s.accent }}>
      <button type="button" className="pf-back" onClick={onBack}>Back to clouds</button>
      <img className="pf-drift one" src={cloud} alt="" />
      <img className="pf-drift two" src={cloud} alt="" />
      <div className="pf-content">
        <header className="pf-hero">
          <div>
            <h1>{s.name}</h1>
            <p className="pf-dept">{s.dept} Department</p>
            <p>{s.intro}</p>
          </div>
          <div className="pf-avatar">
            {s.photo ? <img src={s.photo} alt={s.name} /> : <span>{s.name[0]}<small>Photo to be added</small></span>}
          </div>
        </header>

        <Section title="About me"><p>{s.about}</p></Section>
        {interests}
        <Section title="Projects" className="pf-projects">
          <div className={`pf-grid pf-grid-${s.motif}`}>
            {s.projects.map((p) => <article key={p.title}><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </Section>
        <Section title="Skills">
          <div className="pf-skills">
            {[['Technical', s.technical], ['Soft', s.soft]].map(([label, list]) => (
              <div key={label}><h3>{label} skills</h3><ul>{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </Section>
        <Section title="Education">
          <ul className="pf-list">{s.education.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}</ul>
        </Section>
        <Section title="Achievements and certifications">
          <ul className="pf-list">{s.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        </Section>
        <Section title="Contact">
          <dl>{Object.entries(s.contact).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </Section>
      </div>
    </div>
  );
}

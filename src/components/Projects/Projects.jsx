import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: '01',
    tag: 'Research',
    title: 'Fly Ash Pavement',
    description:
      'Built a road pavement model using fly ash to improve durability and promote eco-friendly construction.',
    techs: ['Fly Ash', 'Pavement Design', 'CBR Analysis', 'Eco Construction'],
  },
  {
    number: '02',
    tag: 'Innovation',
    title: 'Geo-Polymer Concrete',
    description:
      'Developed a cement- and water-free concrete prototype focusing on strength, durability, and sustainability.',
    techs: ['Mix Design', 'Geo-Polymer', 'Sustainability', 'Compressive Strength'],
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headingRef = useRef(null);
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 10%',
          toggleActions: 'play reverse play reverse',
        },
      });

      tl.from(tagRef.current, {
        y: -30, opacity: 0, scale: 0.8,
        duration: 0.5, ease: 'back.out(1.7)',
        clearProps: 'all',
      });

      tl.from(headingRef.current, {
        clipPath: 'inset(0 100% 0 0)', opacity: 0,
        duration: 0.8, ease: 'power3.inOut',
        clearProps: 'all',
      }, '-=0.3');

      const cards = gridRef.current?.querySelectorAll('.proj-card');
      if (cards?.length) {
        tl.from(cards, {
          y: 60, opacity: 0, scale: 0.95,
          duration: 0.6, stagger: 0.12,
          ease: 'power3.out', clearProps: 'all',
        }, '-=0.4');
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-header">
        <span className="projects-tag" ref={tagRef}>Projects</span>
        <h2 className="projects-heading" ref={headingRef}>
          Work I've <span className="projects-heading-accent">Built</span>
        </h2>
      </div>

      <div className="projects-grid" ref={gridRef}>
        {projects.map((p, i) => (
          <div className="proj-card" key={i}>
            <div className="proj-card-top">
              <span className="proj-number">{p.number}</span>
              <span className="proj-tag">{p.tag}</span>
            </div>
            <h3 className="proj-title">{p.title}</h3>
            <p className="proj-desc">{p.description}</p>
            <div className="proj-techs">
              {p.techs.map((t, j) => (
                <span className="proj-tech" key={j}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="projects-deco" aria-hidden="true">
        <div className="proj-deco-circle" />
        <div className="proj-deco-dots" />
      </div>
    </section>
  );
};

export default Projects;

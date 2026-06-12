import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    role: 'Research Intern',
    company: 'UNC Charlotte',
    type: 'Remote',
    period: 'Sep 2024 — Dec 2024',
    color: '#c9a87c',
    bullets: [
      'Participated in the advancement of magnetic levitation (Maglev) train systems through a collaborative research internship.',
      'Supported a government-backed initiative aimed at innovating high-speed rail technology and modernizing transportation infrastructure.',
    ],
  },
  {
    role: 'Drafting Tools Intern',
    company: 'Drafting Tools',
    type: 'Offline',
    period: 'Dec 2025',
    color: '#8b7355',
    bullets: [
      'Completed internship immersed in technical learning, hands-on work, and project-based tasks, shaping a strong practical foundation.',
      'Refined analytical thinking with meaningful exposure to AutoCAD, Civil 3D, Revit, and ETABS — turning knowledge into experience.',
    ],
  },
];

const Experience = () => {
  const sectionRef = useRef(null);
  const block1Ref = useRef(null); // Experience Block

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const playReverse = 'play none restart none';

      // ==========================================
      // TIMELINE 1: EXPERIENCE
      // ==========================================
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: block1Ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      const expTag = block1Ref.current?.querySelector('.exp-tag');
      const expHeading = block1Ref.current?.querySelector('.exp-heading');
      const lineEl = block1Ref.current?.querySelector('.timeline-line');
      const cards = block1Ref.current?.querySelectorAll('.timeline-card');

      if (expTag) {
        tl1.from(expTag, {
          y: -20,
          opacity: 0,
          scale: 0.85,
          duration: 0.5,
          ease: 'back.out(1.7)',
        });
      }

      if (expHeading) {
        tl1.from(expHeading, {
          clipPath: 'inset(0 100% 0 0)',
          opacity: 0,
          duration: 0.8,
          ease: 'power3.inOut',
        }, '-=0.3');
      }

      if (lineEl) {
        tl1.from(lineEl, {
          scaleY: 0,
          transformOrigin: 'top center',
          duration: 1.0,
          ease: 'power2.out',
        }, '-=0.4');
      }

      if (cards?.length) {
        cards.forEach((card, i) => {
          const isLeft = card.classList.contains('card-left');
          const dot = card.querySelector('.timeline-dot');

          tl1.from(card, {
            x: isLeft ? -50 : 50,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
          }, `-=${i === 0 ? 0.8 : 0.4}`);

          if (dot) {
            tl1.from(dot, {
              scale: 0,
              opacity: 0,
              duration: 0.4,
              ease: 'back.out(1.8)',
            }, '-=0.4');
          }
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="exp-section" id="work" ref={sectionRef}>
      {/* ============ EXPERIENCE ============ */}
      <div className="exp-block" ref={block1Ref}>
        <div className="exp-section-header">
          <span className="exp-tag">Experience</span>
          <h2 className="exp-heading">
            Where I&apos;ve <span className="exp-heading-accent">Worked</span>
          </h2>
        </div>

        <div className="exp-timeline">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`timeline-card ${i % 2 === 0 ? 'card-left' : 'card-right'}`}
            >
              <div className="timeline-dot" style={{ background: exp.color }}>
                <span className="dot-index">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="timeline-content">
                <div className="tc-header">
                  <div>
                    <h3 className="tc-role">{exp.role}</h3>
                    <p className="tc-company">
                      {exp.company}
                      <span className="tc-type">{exp.type}</span>
                    </p>
                  </div>
                  <span className="tc-period">{exp.period}</span>
                </div>
                <ul className="tc-bullets">
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative */}
      <div className="exp-deco">
        <div className="exp-deco-grid"></div>
      </div>
    </section>
  );
};

export default Experience;

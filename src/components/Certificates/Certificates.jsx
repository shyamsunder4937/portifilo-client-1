import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Certificates.css';

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    number: '01',
    name: 'Flipkart GRiD 6.0 – Software Development Track',
    description: 'Participated in Level 1 E-Commerce & Tech Quiz organized by Flipkart.',
    year: '2024',
    color: '#8b5e2a',
  },
  {
    number: '02',
    name: 'Prajwalan Hackathon',
    description: 'Showcased problem-solving and technical skills in a competitive environment.',
    year: '2024',
    color: '#7a5020',
  },
  {
    number: '03',
    name: 'Spanish Language Certification',
    description: 'Completed foundational learning in Spanish, enhancing multilingual communication skills.',
    year: '2024',
    color: '#9a6b30',
  },
  {
    number: '04',
    name: 'UNCC Certification',
    description: 'Certified through the University of North Carolina Charlotte research collaboration.',
    year: '2024',
    color: '#8b5e2a',
  },
  {
    number: '05',
    name: 'Indian Concrete Institute Membership Certification',
    description: 'Recognized as a student member of the Indian Concrete Institute.',
    year: '2025',
    color: '#7a5020',
  },
];

const Certificates = () => {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headingRef = useRef(null);
  const listRef = useRef(null);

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

      const items = listRef.current?.querySelectorAll('.cert-row');
      if (items?.length) {
        tl.from(items, {
          x: -60, opacity: 0,
          duration: 0.5, stagger: 0.09,
          ease: 'power3.out', clearProps: 'all',
        }, '-=0.4');
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="certs-section" id="certificates" ref={sectionRef}>
      <div className="certs-header">
        <span className="certs-tag" ref={tagRef}>Certifications</span>
        <h2 className="certs-heading" ref={headingRef}>
          Skills I've <span className="certs-heading-accent">Certified</span>
        </h2>
      </div>

      <div className="certs-list" ref={listRef}>
        {certificates.map((cert, i) => (
          <div className="cert-row" key={i}>
            <span className="cert-row-number" style={{ color: cert.color + '44' }}>
              {cert.number}
            </span>
            <div className="cert-row-bar" style={{ background: cert.color }} />
            <div className="cert-row-info">
              <p className="cert-row-name">{cert.name}</p>
              <p className="cert-row-desc">{cert.description}</p>
            </div>
            <span className="cert-row-year">{cert.year}</span>
            <span className="cert-row-arrow">→</span>
          </div>
        ))}
      </div>

      <div className="certs-deco" aria-hidden="true">
        <div className="certs-deco-ring" />
        <div className="certs-deco-dots" />
      </div>
    </section>
  );
};

export default Certificates;

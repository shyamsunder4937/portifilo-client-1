import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const imageWrapperRef = useRef(null);
  const imageRef = useRef(null);
  const imageCurtainRef = useRef(null);
  const headingRef = useRef(null);
  const tagRef = useRef(null);
  const introRef = useRef(null);
  const bodyRef = useRef(null);
  const statsRef = useRef(null);
  const infoGridRef = useRef(null);
  const interestsRef = useRef(null);
  const ctaRowRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Create a single timeline for the entire About section reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // 1. Tag pill drops in
      tl.from(tagRef.current, {
        y: -35,
        opacity: 0,
        scale: 0.8,
        duration: 0.6,
        ease: 'back.out(1.7)',
      });

      // 2. Heading clip-path reveal (starts slightly before tag finishes)
      tl.from(headingRef.current, {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        duration: 0.8,
        ease: 'power3.inOut',
      }, '-=0.4');

      // 3. Image curtain slides down to reveal & image scales down (parallel)
      tl.fromTo(imageCurtainRef.current,
        { yPercent: 0 },
        {
          yPercent: 100,
          duration: 1.0,
          ease: 'power4.inOut',
        },
        '-=0.6'
      );

      tl.from(imageRef.current, {
        scale: 1.35,
        duration: 1.4,
        ease: 'power2.out',
      }, '-=1.0');

      // 4. Stats card slides up
      tl.from(statsRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.8');

      // 5. Intro text slides up
      tl.from(introRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.6');

      // 6. Body text slides up
      tl.from(bodyRef.current, {
        y: 25,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      }, '-=0.4');

      // 7. Info grid items stagger in
      const infoItems = infoGridRef.current?.querySelectorAll('.info-item');
      if (infoItems?.length) {
        tl.from(infoItems, {
          y: 30,
          opacity: 0,
          scale: 0.96,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          immediateRender: false,
        }, '-=0.4');
      }

      // 8. Interest tags slide in
      const tags = interestsRef.current?.querySelectorAll('.interest-tag');
      if (tags?.length) {
        tl.from(tags, {
          x: 30,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          ease: 'power2.out',
        }, '-=0.3');
      }

      // 9. CTA buttons slide up
      tl.from(ctaRowRef.current, {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
      }, '-=0.3');

      // Continuous parallax on image on scroll (separate from entrance timeline)
      gsap.to(imageRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      {/* Section Heading */}
      <div className="about-header">
        <span className="about-tag" ref={tagRef}>About Me</span>
        <h2 className="about-heading" ref={headingRef}>
          Designing Structures,<br />
          <span className="heading-accent">Building the Future.</span>
        </h2>
      </div>

      {/* Main Content */}
      <div className="about-content">
        {/* Image Column */}
        <div className="about-image-col">
          <div className="about-image-wrapper" ref={imageWrapperRef}>
            <img
              src="/rohitha-hero.jpeg"
              alt="Rohitha Sri Sai Bonu"
              className="about-image"
              ref={imageRef}
            />
            <div className="about-image-curtain" ref={imageCurtainRef}></div>
            <div className="about-image-frame"></div>
            <div className="about-image-accent"></div>
          </div>

          {/* Stats floating card */}
          <div className="about-stats-card" ref={statsRef}>
            <div className="stat-item">
              <span className="stat-number">7.92</span>
              <span className="stat-label">GPA / 10</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Internships</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">2</span>
              <span className="stat-label">Projects</span>
            </div>
          </div>
        </div>

        {/* Text Column */}
        <div className="about-text-col">
          <p className="about-intro" ref={introRef}>
            I&apos;m <strong>Rohitha Sri Sai Bonu</strong>, a passionate Civil Engineering
            student at Shri Vishnu Engineering College for Women, driven by the desire
            to create sustainable and innovative structures that stand the test of time.
          </p>

          <p className="about-body" ref={bodyRef}>
            My journey in engineering is fueled by a deep curiosity for structural design,
            eco-friendly construction, and cutting-edge drafting tools. From developing
            fly ash pavements to geo-polymer concrete prototypes, I&apos;m committed to
            pushing the boundaries of sustainable construction.
          </p>

          {/* Info Grid */}
          <div className="about-info-grid" ref={infoGridRef}>
            <div className="info-item">
              <span className="info-label">Education</span>
              <span className="info-value">B.Tech Civil Engineering, 2027</span>
            </div>
            <div className="info-item">
              <span className="info-label">College</span>
              <span className="info-value">Shri Vishnu Engineering College for Women</span>
            </div>
            <div className="info-item">
              <span className="info-label">Location</span>
              <span className="info-value">Eluru, Andhra Pradesh, India</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">
                <a href="mailto:rohithaaa26@gmail.com">rohithaaa26@gmail.com</a>
              </span>
            </div>
          </div>

          {/* Interests */}
          <div className="about-interests" ref={interestsRef}>
            <span className="interests-label">Interests</span>
            <div className="interests-tags">
              <span className="interest-tag">Line Art</span>
              <span className="interest-tag">Travelling</span>
              <span className="interest-tag">Exercise</span>
              <span className="interest-tag">Structural Design</span>
              <span className="interest-tag">Sustainability</span>
            </div>
          </div>

          {/* CTA */}
          <div className="about-cta-row" ref={ctaRowRef}>
            <a href="#contact" className="about-cta-primary">
              <span>Get In Touch</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              href="/ROHITHA.B(23B01A0110).pdf"
              className="about-cta-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="about-deco">
        <div className="about-deco-circle"></div>
        <div className="about-deco-dots"></div>
      </div>
    </section>
  );
};

export default About;

import { useEffect, useRef, useLayoutEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);
  const descRef = useRef(null);
  const bottomRef = useRef(null);
  const navRef = useRef(null);
  const brandRef = useRef(null);
  const curtainRef = useRef(null);

  // Mouse parallax
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      heroRef.current.style.setProperty('--mouse-x', `${x}px`);
      heroRef.current.style.setProperty('--mouse-y', `${y}px`);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // GSAP entrance timeline
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Nav slides down
      tl.from(navRef.current, {
        y: -40,
        opacity: 0,
        duration: 0.8,
      });

      // Brand name letter spacing reveal
      tl.from(brandRef.current, {
        letterSpacing: '16px',
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
      }, '-=0.5');

      // Image curtain wipe — the curtain slides up to reveal the image
      tl.to(curtainRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: 'power4.inOut',
      }, '-=0.8');

      // Image scale from zoomed in
      tl.from(imageRef.current, {
        scale: 1.3,
        duration: 1.6,
        ease: 'power2.out',
      }, '-=1.2');

      // Title line 1 — clip-path reveal from left
      tl.from(titleLine1Ref.current, {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        x: -30,
        duration: 0.9,
        ease: 'power3.inOut',
      }, '-=1.0');

      // Title line 2 — clip-path reveal from left with slight delay
      tl.from(titleLine2Ref.current, {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        x: -30,
        duration: 0.9,
        ease: 'power3.inOut',
      }, '-=0.7');

      // Subtitle fades up
      tl.from(subtitleRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
      }, '-=0.4');

      // CTA button slides up
      tl.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
      }, '-=0.3');

      // Description slides in from right
      tl.from(descRef.current, {
        x: 60,
        opacity: 0,
        duration: 0.8,
      }, '-=0.5');

      // Bottom bar slides up
      tl.from(bottomRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.6,
      }, '-=0.4');

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero-section" id="hero" ref={heroRef}>
      {/* Navigation */}
      <nav className="hero-nav" ref={navRef}>
        <div className="nav-left">
          <button className="menu-btn" aria-label="Menu">
            <span className="menu-line"></span>
            <span className="menu-line"></span>
          </button>
          <span className="nav-label">Menu</span>
        </div>
        <div className="nav-center">
          <span className="brand-name" ref={brandRef}>
            ROHITHA SRI SAI BONU
          </span>
        </div>
        <div className="nav-right">
          <a href="#about" className="nav-link">About</a>
          <a href="#work" className="nav-link nav-link-accent">
            Portfolio
          </a>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="hero-content">
        {/* Left Side — Title & CTA */}
        <div className="hero-left">
          <div className="hero-title-block">
            <h1 className="hero-title">
              <span className="title-line" ref={titleLine1Ref}>Civil</span>
              <span className="title-line" ref={titleLine2Ref}>Engineer</span>
            </h1>
            <p className="hero-subtitle" ref={subtitleRef}>
              B.Tech | Civil Engineering — 2027
            </p>
            <a href="#work" className="hero-cta" ref={ctaRef}>
              <span>View Work</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        {/* Center — Portrait Image with curtain reveal */}
        <div className="hero-center">
          <div className="hero-image-wrapper" ref={imageContainerRef}>
            <div className="hero-image-container">
              <img
                src="/rohitha-portrait.jpeg"
                alt="Rohitha Sri Sai Bonu — Civil Engineer"
                className="hero-image"
                ref={imageRef}
              />
              {/* Curtain overlay that wipes away */}
              <div className="image-curtain" ref={curtainRef}></div>
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>

        {/* Right Side — Description */}
        <div className="hero-right">
          <div className="hero-description" ref={descRef}>
            <p>
              To leverage technical expertise, problem-solving skills, and adaptability
              to contribute effectively to projects, ensuring quality and innovation
              in a dynamic environment.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="hero-bottom" ref={bottomRef}>
        <div className="bottom-left">
          <span className="bottom-label">Core Skills</span>
        </div>
        <div className="bottom-center">
          <span className="bottom-tag">AutoCAD</span>
          <span className="bottom-divider">·</span>
          <span className="bottom-tag">Revit</span>
          <span className="bottom-divider">·</span>
          <span className="bottom-tag">Staad Pro</span>
          <span className="bottom-divider">·</span>
          <span className="bottom-tag">Civil3D</span>
        </div>
        <div className="bottom-right">
          <span className="bottom-label">Eluru, Andhra Pradesh</span>
        </div>
      </div>

      {/* Floating decorative elements */}
      <div className="hero-decoration">
        <div className="deco-circle deco-circle-1"></div>
        <div className="deco-circle deco-circle-2"></div>
        <div className="deco-line deco-line-1"></div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          className="scroll-dot"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;

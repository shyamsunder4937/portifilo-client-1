import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Activities.css';

gsap.registerPlugin(ScrollTrigger);

const interests = [
  'Interested in construction equipment and road infrastructure',
  'Passionate about building and structural development',
  'Interested in learning product management and customer support processes in engineering industries',
];

const memberships = [
  { name: 'Student Member of Indian Concrete Institute', short: 'ICI' },
  { name: 'Student Member of Indian Society for Technical Education', short: 'ISTE' },
];

const activities = [
  {
    role: 'Hostel Representative (HR)',
    desc: 'Led team with focus on leadership and conflict resolution.',
  },
  {
    role: 'Coordinator — Style & Slay Club',
    desc: 'Handled event planning, communication, and teamwork.',
  },
  {
    role: 'Well-Dressed Participant',
    desc: 'Competed in fashion events, building confidence, stage presence, and public speaking skills.',
  },
];

// Helper — animate a single element in with its own ScrollTrigger
const animateIn = (el, fromVars, trigger) => {
  if (!el) return;
  gsap.fromTo(
    el,
    { ...fromVars },
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      clipPath: 'inset(0 0% 0 0)',
      duration: fromVars.duration ?? 0.55,
      ease: fromVars.ease ?? 'power3.out',
      immediateRender: false,
      scrollTrigger: {
        trigger,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    },
  );
};

// Helper — stagger-animate a NodeList
const animateInStagger = (els, fromVars, trigger, delay = 0) => {
  if (!els || !els.length) return;
  gsap.fromTo(
    els,
    { ...fromVars },
    {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: fromVars.duration ?? 0.5,
      ease: fromVars.ease ?? 'power3.out',
      stagger: fromVars.stagger ?? 0.1,
      delay,
      immediateRender: false,
      scrollTrigger: {
        trigger,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    },
  );
};

const Activities = () => {
  const sectionRef      = useRef(null);
  const interestBlockRef = useRef(null);
  const interestTagRef   = useRef(null);
  const interestHeadRef  = useRef(null);
  const interestListRef  = useRef(null);
  const memberBlockRef   = useRef(null);
  const memberTagRef     = useRef(null);
  const memberListRef    = useRef(null);
  const actBlockRef      = useRef(null);
  const actTagRef        = useRef(null);
  const actGridRef       = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // ── Academic Interests ──────────────────────────────────────────────────
      const intBlock = interestBlockRef.current;

      animateIn(interestTagRef.current,
        { opacity: 0, y: -20, scale: 0.85, ease: 'back.out(1.7)', duration: 0.5 },
        intBlock);

      animateIn(interestHeadRef.current,
        { opacity: 0, clipPath: 'inset(0 100% 0 0)', ease: 'power3.inOut', duration: 0.7 },
        intBlock);

      animateInStagger(
        interestListRef.current?.querySelectorAll('.act-interest-item'),
        { opacity: 0, x: -40, stagger: 0.1, ease: 'power3.out', duration: 0.5 },
        intBlock, 0.3);

      // ── Memberships ─────────────────────────────────────────────────────────
      const memBlock = memberBlockRef.current;

      animateIn(memberTagRef.current,
        { opacity: 0, y: -20, scale: 0.85, ease: 'back.out(1.7)', duration: 0.5 },
        memBlock);

      animateInStagger(
        memberListRef.current?.querySelectorAll('.act-member-item'),
        { opacity: 0, x: -40, stagger: 0.12, ease: 'power3.out', duration: 0.5 },
        memBlock, 0.25);

      // ── Activities ──────────────────────────────────────────────────────────
      const actBlock = actBlockRef.current;

      animateIn(actTagRef.current,
        { opacity: 0, y: -20, scale: 0.85, ease: 'back.out(1.7)', duration: 0.5 },
        actBlock);

      animateInStagger(
        actGridRef.current?.querySelectorAll('.act-card'),
        { opacity: 0, y: 50, scale: 0.96, stagger: 0.12, ease: 'power3.out', duration: 0.55 },
        actBlock, 0.25);

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="activities-section" id="activities" ref={sectionRef}>

      {/* ── Academic Interests ── */}
      <div className="act-block" ref={interestBlockRef}>
        <div className="act-block-header">
          <span className="act-tag" ref={interestTagRef}>Academic Interests</span>
          <h2 className="act-heading" ref={interestHeadRef}>
            What <span className="act-heading-accent">Drives Me</span>
          </h2>
        </div>
        <ul className="act-interest-list" ref={interestListRef}>
          {interests.map((item, i) => (
            <li className="act-interest-item" key={i}>
              <span className="act-interest-dot" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="act-divider" />

      {/* ── Membership Details ── */}
      <div className="act-block" ref={memberBlockRef}>
        <div className="act-block-header">
          <span className="act-tag" ref={memberTagRef}>Membership Details</span>
          <h2 className="act-heading">
            Professional <span className="act-heading-accent">Memberships</span>
          </h2>
        </div>
        <ul className="act-member-list" ref={memberListRef}>
          {memberships.map((m, i) => (
            <li className="act-member-item" key={i}>
              <span className="act-member-badge">{m.short}</span>
              <span className="act-member-name">{m.name} ({m.short})</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="act-divider" />

      {/* ── Extra Co-Curricular ── */}
      <div className="act-block" ref={actBlockRef}>
        <div className="act-block-header">
          <span className="act-tag" ref={actTagRef}>Extra Co-Curricular</span>
          <h2 className="act-heading">
            Beyond the <span className="act-heading-accent">Classroom</span>
          </h2>
        </div>
        <div className="act-grid" ref={actGridRef}>
          {activities.map((a, i) => (
            <div className="act-card" key={i}>
              <span className="act-card-index">{String(i + 1).padStart(2, '0')}</span>
              <div className="act-card-body">
                <p className="act-card-role">{a.role}</p>
                <p className="act-card-desc">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="act-deco" aria-hidden="true">
        <div className="act-deco-ring" />
        <div className="act-deco-dots" />
      </div>
    </section>
  );
};

export default Activities;

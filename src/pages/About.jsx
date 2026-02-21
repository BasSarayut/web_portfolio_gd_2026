import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { counterUp, drawLine } from '../utils/animations';
import '../styles/About.css';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'Brand Identity', level: 95 },
  { name: 'Typography', level: 90 },
  { name: 'Print Design', level: 88 },
  { name: 'UI/UX Design', level: 85 },
  { name: 'Illustration', level: 80 },
  { name: 'Motion Graphics', level: 75 },
];

const timeline = [
  { year: '2025 — Present', title: 'Senior Graphic Designer', company: 'Creative Studio Pro', desc: 'Leading brand identity projects and mentoring junior designers on design systems.' },
  { year: '2023 — 2025', title: 'Graphic Designer', company: 'DesignLab Agency', desc: 'Created visual identities, marketing collateral, and digital assets for 30+ clients.' },
  { year: '2021 — 2023', title: 'Junior Designer', company: 'Pixel & Co.', desc: 'Contributed to packaging design and print production, building core design skills.' },
  { year: '2021', title: 'B.F.A. in Graphic Design', company: 'School of Visual Arts', desc: 'Graduated with honors, focused on typography and visual communication.' },
];

function About() {
  const heroRef = useRef(null);
  const philosophyRef = useRef(null);
  const skillsRef = useRef(null);
  const timelineRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        const textEls = heroRef.current.querySelectorAll('.about-hero__label, .about-hero__title, .about-hero__bio');
        gsap.from(textEls, { x: -50, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.2 });

        const frame = heroRef.current.querySelector('.about-hero__image-frame');
        if (frame) gsap.from(frame, { x: 50, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.4 });

        gsap.from(heroRef.current.querySelectorAll('.about-hero__corner'), {
          scale: 0, opacity: 0, duration: 0.6, stagger: 0.2, ease: 'back.out(1.7)', delay: 0.8,
        });
      }

      if (philosophyRef.current) {
        const card = philosophyRef.current.querySelector('.about-philosophy__card');
        gsap.from(card, {
          y: 40, opacity: 0, scale: 0.96, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      if (skillsRef.current) {
        const items = skillsRef.current.querySelectorAll('.about-skills__item');
        items.forEach((item, i) => {
          const fill = item.querySelector('.about-skills__fill');
          const percent = item.querySelector('.about-skills__percent');
          const level = skills[i]?.level || 0;

          gsap.fromTo(fill, { width: '0%' }, {
            width: `${level}%`, duration: 1.2, delay: i * 0.1, ease: 'power2.out',
            scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' },
          });

          if (percent) counterUp(percent, level, '%', { delay: i * 0.1 });

          gsap.from(item, {
            x: -30, opacity: 0, duration: 0.6, delay: i * 0.08, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 90%', toggleActions: 'play none none none' },
          });
        });
      }

      if (timelineRef.current) {
        drawLine('.timeline', { start: 'top 80%', end: 'bottom 50%' });
        const timeItems = timelineRef.current.querySelectorAll('.timeline__item');
        timeItems.forEach((item, i) => {
          gsap.from(item, {
            y: 40, opacity: 0, duration: 0.6, delay: i * 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' },
          });
          const dot = item.querySelector('.timeline__dot');
          if (dot) {
            gsap.from(dot, {
              scale: 0, duration: 0.4, delay: i * 0.12 + 0.2, ease: 'back.out(2)',
              scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none none' },
            });
          }
        });
      }

      if (ctaRef.current) {
        gsap.from(ctaRef.current, {
          y: 30, opacity: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedPage>
      <SEO
        title="About"
        description="Learn about my journey as a graphic designer — skills, experience, and design philosophy."
      />

      <section className="about-hero" ref={heroRef}>
        <div className="container about-hero__inner">
          <div className="about-hero__text">
            <p className="about-hero__label">About Me</p>
            <h1 className="about-hero__title">
              Designing with<br /><span className="gradient-text">Purpose & Passion</span>
            </h1>
            <p className="about-hero__bio">
              I'm a graphic designer who believes great design is more than aesthetics —
              it's about solving problems, telling stories, and creating connections.
              With 5+ years of experience across branding, print, and digital design,
              I bring a strategic yet creative approach to every project.
            </p>
            <p className="about-hero__bio">
              When I'm not designing, you'll find me exploring photography, sketching
              in coffee shops, or diving deep into design history and typography.
            </p>
          </div>
          <div className="about-hero__visual">
            <div className="about-hero__image-frame">
              <div className="about-hero__image-placeholder">
                <User size={64} strokeWidth={1} />
              </div>
              <div className="about-hero__corner about-hero__corner--tl" />
              <div className="about-hero__corner about-hero__corner--br" />
            </div>
          </div>
        </div>
      </section>

      <section className="section about-philosophy" ref={philosophyRef}>
        <div className="container">
          <div className="about-philosophy__card">
            <h3 className="about-philosophy__quote">
              "Design is not just what it looks like and feels like. Design is how it works."
            </h3>
            <p className="about-philosophy__author">— Steve Jobs</p>
          </div>
        </div>
      </section>

      <section className="section about-skills" ref={skillsRef}>
        <div className="container">
          <SectionHeading title="Skills & Expertise" subtitle="A breadth of skills honed through years of diverse projects." />
          <div className="about-skills__grid">
            {skills.map((skill) => (
              <div key={skill.name} className="about-skills__item">
                <div className="about-skills__info">
                  <span className="about-skills__name">{skill.name}</span>
                  <span className="about-skills__percent">0%</span>
                </div>
                <div className="about-skills__bar">
                  <div className="about-skills__fill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-timeline" ref={timelineRef}>
        <div className="container">
          <SectionHeading title="Experience" subtitle="My professional journey in the world of design." />
          <div className="timeline">
            {timeline.map((item, i) => (
              <div key={i} className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__content">
                  <span className="timeline__year">{item.year}</span>
                  <h3 className="timeline__title">{item.title}</h3>
                  <p className="timeline__company">{item.company}</p>
                  <p className="timeline__desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" ref={ctaRef}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div>
            <h2>Interested in working together?</h2>
            <p style={{ color: 'var(--gray-500)', marginBottom: 'var(--space-xl)', fontSize: 'var(--text-lg)' }}>
              I'm always open to discussing new projects and creative ideas.
            </p>
            <Link to="/contact" className="btn btn--primary">Get In Touch</Link>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}

export default About;

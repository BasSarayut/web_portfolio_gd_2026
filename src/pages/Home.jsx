import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Palette, PenTool, Monitor, Pencil, ArrowRight } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import { parallax, magneticHover, staggerChildren } from '../utils/animations';
import '../styles/Home.css';

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = projects.slice(0, 4);

const services = [
  { icon: <Palette size={28} />, title: 'Brand Identity', desc: 'Logos, color systems, typography & brand guidelines that make you unforgettable.' },
  { icon: <PenTool size={28} />, title: 'Print Design', desc: 'Posters, magazines, packaging — tactile designs that demand attention.' },
  { icon: <Monitor size={28} />, title: 'Digital Design', desc: 'UI/UX, web graphics, social media assets that drive engagement.' },
  { icon: <Pencil size={28} />, title: 'Illustration', desc: 'Custom illustrations and visual storytelling for any medium.' },
];

function Home() {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroEls = heroRef.current?.querySelectorAll('.hero__label, .hero__title, .hero__subtitle, .hero__actions');
      if (heroEls?.length) {
        gsap.from(heroEls, { y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.2 });
      }

      parallax('.hero__blob--1', { yPercent: -30, trigger: '.hero' });
      parallax('.hero__blob--2', { yPercent: 25, trigger: '.hero' });
      parallax('.hero__blob--3', { yPercent: -15, trigger: '.hero' });

      staggerChildren('.featured__grid', '.project-card', { y: 60, stagger: 0.12, start: 'top 85%' });

      if (servicesRef.current) {
        gsap.from(servicesRef.current.querySelectorAll('.services__card'), {
          y: 50, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: servicesRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        });
      }

      parallax('.about-teaser__shape', { yPercent: -20, trigger: '.about-teaser' });
      parallax('.about-teaser__shape--2', { yPercent: 15, trigger: '.about-teaser' });

      if (ctaRef.current) {
        gsap.from(ctaRef.current.querySelector('.cta-card'), {
          scale: 0.92, opacity: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });
      }

      const btns = document.querySelectorAll('.hero__actions .btn');
      const cleanups = [];
      btns.forEach((btn) => cleanups.push(magneticHover(btn, 0.25)));
      return () => cleanups.forEach((fn) => fn && fn());
    });

    return () => ctx.revert();
  }, []);

  return (
    <AnimatedPage>
      <SEO
        title="Home"
        description="Creative Graphic Design Portfolio — Branding, Print, Digital Art & Visual Identity"
      />

      {/* ── Hero Section ─── */}
      <section className="hero" ref={heroRef}>
        <div className="hero__blob hero__blob--1" />
        <div className="hero__blob hero__blob--2" />
        <div className="hero__blob hero__blob--3" />

        <div className="hero__content container">
          <p className="hero__label">Graphic Designer &amp; Visual Storyteller</p>
          <h1 className="hero__title">
            Crafting Visual<br />
            <span className="gradient-text">Experiences</span><br />
            That Inspire
          </h1>
          <p className="hero__subtitle">
            I transform ideas into compelling visual narratives through
            thoughtful design, bold aesthetics, and meticulous attention to detail.
          </p>
          <div className="hero__actions">
            <Link to="/works" className="btn btn--primary">
              View My Work <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn--outline">About Me</Link>
          </div>
        </div>

        <motion.div className="hero__scroll" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
          <span>Scroll</span>
          <div className="hero__scroll-line" />
        </motion.div>
      </section>

      {/* ── Featured Works ─── */}
      <section className="section featured">
        <div className="container">
          <SectionHeading title="Featured Works" subtitle="Selected projects that showcase creativity, strategy, and craft." />
          <div className="featured__grid">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <div className="featured__cta">
            <Link to="/works" className="btn btn--outline">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Services ─── */}
      <section className="section services" ref={servicesRef}>
        <div className="container">
          <SectionHeading title="What I Do" subtitle="Comprehensive design services tailored to elevate your brand." />
          <div className="services__grid">
            {services.map((service) => (
              <div className="services__card" key={service.title}>
                <span className="services__icon">{service.icon}</span>
                <h3 className="services__title">{service.title}</h3>
                <p className="services__desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About Teaser ─── */}
      <section className="section about-teaser">
        <div className="container about-teaser__inner">
          <div className="about-teaser__content">
            <div className="section-heading section-heading--left">
              <div className="section-heading__accent" />
              <h2 className="section-heading__title">A Bit About Me</h2>
            </div>
            <p className="about-teaser__text">
              I'm a passionate graphic designer with 5+ years creating visual identities,
              print materials, and digital experiences. I believe great design is invisible —
              it connects, tells stories, and evokes emotion without effort.
            </p>
            <Link to="/about" className="btn btn--primary">Learn More</Link>
          </div>
          <div className="about-teaser__visual">
            <div className="about-teaser__shape" />
            <div className="about-teaser__shape about-teaser__shape--2" />
          </div>
        </div>
      </section>

      {/* ── CTA ─── */}
      <section className="section cta-section" ref={ctaRef}>
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-card__title">Have a project in mind?</h2>
            <p className="cta-card__text">Let's collaborate and bring your vision to life with design that makes an impact.</p>
            <Link to="/contact" className="btn btn--primary">
              Get In Touch <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}

export default Home;

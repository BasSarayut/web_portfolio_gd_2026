import { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Keyboard, Parallax } from 'swiper/modules';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import SEO from '../components/SEO';
import projects from '../data/projects';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../styles/WorkDetail.css';

gsap.registerPlugin(ScrollTrigger);

function WorkDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const heroRef = useRef(null);
  const infoRef = useRef(null);
  const navRef = useRef(null);

  if (!project) return <Navigate to="/works" replace />;

  const currentIndex = projects.indexOf(project);
  const prevProject = projects[currentIndex - 1] || projects[projects.length - 1];
  const nextProject = projects[currentIndex + 1] || projects[0];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const heroBg = heroRef.current?.querySelector('.work-hero__bg img');
      if (heroBg) {
        gsap.to(heroBg, {
          yPercent: 20, ease: 'none',
          scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
        });
      }

      const heroContent = heroRef.current?.querySelector('.work-hero__content');
      if (heroContent) {
        gsap.from(heroContent.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.3 });
      }

      if (infoRef.current) {
        gsap.from(infoRef.current.querySelectorAll('.work-info__main, .work-info__meta-item'), {
          y: 40, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: infoRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        });
      }

      if (navRef.current) {
        gsap.from(navRef.current.querySelectorAll('.work-nav__link'), {
          y: 30, opacity: 0, duration: 0.6, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: navRef.current, start: 'top 90%', toggleActions: 'play none none none' },
        });
      }
    });

    return () => ctx.revert();
  }, [id]);

  return (
    <AnimatedPage>
      <SEO
        title={project.title}
        description={project.description}
      />

      {/* ── Hero Banner ─── */}
      <section className="work-hero" ref={heroRef}>
        <div className="work-hero__bg">
          <img src={project.images[0]} alt={project.title} />
          <div className="work-hero__overlay" />
        </div>
        <div className="work-hero__content container">
          <span className="work-hero__category">{project.category}</span>
          <h1 className="work-hero__title">{project.title}</h1>
          <p className="work-hero__year">{project.year}</p>
        </div>
      </section>

      {/* ── Project Info ─── */}
      <section className="work-info container" ref={infoRef}>
        <div className="work-info__grid">
          <div className="work-info__main">
            <h2>About This Project</h2>
            <p className="work-info__description">{project.description}</p>
            <p className="work-info__brief">{project.brief}</p>
          </div>
          <div className="work-info__meta">
            <div className="work-info__meta-item">
              <h4>Client</h4>
              <p>{project.client}</p>
            </div>
            <div className="work-info__meta-item">
              <h4>Category</h4>
              <p>{project.category}</p>
            </div>
            <div className="work-info__meta-item">
              <h4>Year</h4>
              <p>{project.year}</p>
            </div>
            <div className="work-info__meta-item">
              <h4>Tools</h4>
              <div className="work-info__tools">
                {project.tools.map((tool) => (
                  <span key={tool} className="work-info__tool-tag">{tool}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Swiper Gallery ─── */}
      <section className="work-gallery container">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, Parallax]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          keyboard={{ enabled: true }}
          parallax={true}
          className="work-gallery__swiper"
        >
          {project.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="work-gallery__slide">
                <LazyLoadImage
                  src={img}
                  alt={`${project.title} — image ${i + 1}`}
                  effect="blur"
                  wrapperClassName="work-gallery__img-wrapper"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ── Prev / Next Navigation ─── */}
      <section className="work-nav container" ref={navRef}>
        <Link to={`/works/${prevProject.id}`} className="work-nav__link work-nav__link--prev">
          <ArrowLeft size={16} className="work-nav__arrow" />
          <div>
            <span className="work-nav__label">Previous</span>
            <span className="work-nav__project-name">{prevProject.title}</span>
          </div>
        </Link>
        <Link to={`/works/${nextProject.id}`} className="work-nav__link work-nav__link--next">
          <div>
            <span className="work-nav__label">Next</span>
            <span className="work-nav__project-name">{nextProject.title}</span>
          </div>
          <ArrowRight size={16} className="work-nav__arrow" />
        </Link>
      </section>
    </AnimatedPage>
  );
}

export default WorkDetail;

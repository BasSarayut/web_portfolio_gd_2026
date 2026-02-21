import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedPage from '../components/AnimatedPage';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import projects, { categories } from '../data/projects';
import '../styles/Works.css';

gsap.registerPlugin(ScrollTrigger);

function Works() {
  const [activeCategory, setActiveCategory] = useState('All');
  const gridRef = useRef(null);
  const filtersRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (filtersRef.current) {
        gsap.from(filtersRef.current.querySelectorAll('.works__filter-btn'), {
          y: 20, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', delay: 0.3,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.querySelectorAll('.project-card'), {
          y: 40, opacity: 0, scale: 0.95, duration: 0.6, stagger: 0.08, ease: 'power3.out', clearProps: 'all',
        });
      }
    });
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <AnimatedPage>
      <SEO
        title="Works"
        description="A curated collection of graphic design projects spanning branding, print, digital, and packaging."
      />

      <section className="works-hero">
        <div className="container">
          <SectionHeading
            title="My Works"
            subtitle="A curated collection of projects spanning branding, print, digital, and packaging design."
          />
          <div className="works__filters" ref={filtersRef}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`works__filter-btn ${activeCategory === cat ? 'works__filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="works-grid-section">
        <div className="container">
          <div className="works__grid" ref={gridRef}>
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <p className="works__empty">No projects found in this category.</p>
          )}
        </div>
      </section>
    </AnimatedPage>
  );
}

export default Works;

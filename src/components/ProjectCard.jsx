import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import '../styles/ProjectCard.css';

function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      gsap.to(card, {
        rotateX, rotateY, duration: 0.4, ease: 'power2.out', transformPerspective: 800,
      });
    };

    const handleLeave = () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power2.out' });
    };

    card.addEventListener('mousemove', handleMove);
    card.addEventListener('mouseleave', handleLeave);

    return () => {
      card.removeEventListener('mousemove', handleMove);
      card.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <Link to={`/works/${project.id}`} className="project-card" ref={cardRef}>
      <div className="project-card__image-wrapper">
        <LazyLoadImage
          className="project-card__image"
          src={project.thumbnail}
          alt={project.title}
          effect="blur"
          wrapperClassName="project-card__lazy-wrapper"
        />
        <div className="project-card__overlay">
          <span className="project-card__view">View Project →</span>
        </div>
      </div>
      <div className="project-card__content">
        <span className="project-card__category" style={{ color: project.color }}>
          {project.category}
        </span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>
      </div>
    </Link>
  );
}

export default ProjectCard;

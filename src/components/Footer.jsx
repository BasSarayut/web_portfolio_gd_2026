import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Diamond, ExternalLink } from 'lucide-react';
import '../styles/Footer.css';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_LINKS = [
  { name: 'Dribbble', url: 'https://dribbble.com' },
  { name: 'Behance', url: 'https://behance.net' },
  { name: 'Instagram', url: 'https://instagram.com' },
  { name: 'LinkedIn', url: 'https://linkedin.com' },
];

function Footer() {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = footerRef.current;
      if (!el) return;

      const cols = el.querySelectorAll('.footer__brand, .footer__column');
      gsap.from(cols, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      });

      const divider = el.querySelector('.footer__divider');
      if (divider) {
        gsap.fromTo(
          divider,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__divider" />

      <div className="footer__inner container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <Diamond className="footer__logo-icon" size={18} />
            <span>Portfolio</span>
          </Link>
          <p className="footer__tagline">
            Crafting visual stories that inspire and connect.
          </p>
        </div>

        <div className="footer__column">
          <h4 className="footer__column-title">Navigation</h4>
          <ul className="footer__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/works">Works</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__column">
          <h4 className="footer__column-title">Connect</h4>
          <ul className="footer__list">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.name}>
                <a href={social.url} target="_blank" rel="noopener noreferrer">
                  {social.name}
                  <ExternalLink size={12} style={{ marginLeft: 6, opacity: 0.5 }} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {currentYear} Portfolio. All rights reserved.</p>
        <p className="footer__credit">
          Designed with <span className="footer__heart">♥</span> and creativity
        </p>
      </div>
    </footer>
  );
}

export default Footer;

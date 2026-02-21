import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Clock, Send, Dribbble, Figma, Instagram, Linkedin } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import { magneticHover, parallax } from '../utils/animations';
import '../styles/Contact.css';

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { name: 'Dribbble', icon: <Dribbble size={20} />, url: 'https://dribbble.com' },
  { name: 'Behance', icon: <Figma size={20} />, url: 'https://behance.net' },
  { name: 'Instagram', icon: <Instagram size={20} />, url: 'https://instagram.com' },
  { name: 'LinkedIn', icon: <Linkedin size={20} />, url: 'https://linkedin.com' },
];

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const infoRef = useRef(null);
  const submitRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      parallax('.contact-hero__blob--1', { yPercent: -25, trigger: '.contact-hero' });
      parallax('.contact-hero__blob--2', { yPercent: 20, trigger: '.contact-hero' });

      if (formRef.current) {
        gsap.from(formRef.current.querySelectorAll('.contact-form__group, .contact-form__row'), {
          x: -40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.2,
        });
      }

      if (infoRef.current) {
        gsap.from(infoRef.current, { x: 40, opacity: 0, duration: 0.7, ease: 'power3.out', delay: 0.35 });
        gsap.from(infoRef.current.querySelectorAll('.contact-info__item'), {
          y: 20, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out', delay: 0.55,
        });
        gsap.from(infoRef.current.querySelectorAll('.contact-info__social-link'), {
          scale: 0.8, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'back.out(1.7)', delay: 0.75,
        });
      }

      if (submitRef.current) magneticHover(submitRef.current, 0.3);
    });

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <AnimatedPage>
      <SEO
        title="Contact"
        description="Get in touch for graphic design projects — branding, print, digital art, and visual identity."
      />

      <section className="contact-hero">
        <div className="container">
          <SectionHeading title="Get In Touch" subtitle="Have a project in mind or just want to say hello? I'd love to hear from you." />
        </div>
        <div className="contact-hero__blob contact-hero__blob--1" />
        <div className="contact-hero__blob contact-hero__blob--2" />
      </section>

      <section className="contact-content container">
        <div className="contact-content__grid">
          <div className="contact-form__wrapper" ref={formRef}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <div className="contact-form__group">
                  <label htmlFor="name" className="contact-form__label">Name</label>
                  <input id="name" name="name" type="text" className="contact-form__input" placeholder="Your name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="contact-form__group">
                  <label htmlFor="email" className="contact-form__label">Email</label>
                  <input id="email" name="email" type="email" className="contact-form__input" placeholder="your@email.com" value={formData.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="contact-form__group">
                <label htmlFor="subject" className="contact-form__label">Subject</label>
                <input id="subject" name="subject" type="text" className="contact-form__input" placeholder="What's this about?" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="contact-form__group">
                <label htmlFor="message" className="contact-form__label">Message</label>
                <textarea id="message" name="message" className="contact-form__textarea" placeholder="Tell me about your project..." rows="6" value={formData.message} onChange={handleChange} required />
              </div>
              <button type="submit" className="btn btn--primary contact-form__submit" ref={submitRef}>
                Send Message <Send size={18} />
              </button>
              {submitted && (
                <p className="contact-form__success">✅ Message sent successfully! I'll get back to you soon.</p>
              )}
            </form>
          </div>

          <div className="contact-info" ref={infoRef}>
            <div className="contact-info__card">
              <h3 className="contact-info__title">Let's create something amazing</h3>
              <p className="contact-info__text">
                Whether you need a complete brand identity, a stunning print piece,
                or a digital experience — I'm here to help bring your vision to life.
              </p>
              <div className="contact-info__details">
                <div className="contact-info__item">
                  <span className="contact-info__icon"><Mail size={20} /></span>
                  <div><h4>Email</h4><p>hello@portfolio.design</p></div>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__icon"><MapPin size={20} /></span>
                  <div><h4>Location</h4><p>Bangkok, Thailand</p></div>
                </div>
                <div className="contact-info__item">
                  <span className="contact-info__icon"><Clock size={20} /></span>
                  <div><h4>Availability</h4><p>Open to freelance projects</p></div>
                </div>
              </div>
              <div className="contact-info__socials">
                <h4 className="contact-info__socials-title">Follow Me</h4>
                <div className="contact-info__socials-grid">
                  {socials.map((social) => (
                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="contact-info__social-link">
                      <span className="contact-info__social-icon">{social.icon}</span>
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </AnimatedPage>
  );
}

export default Contact;

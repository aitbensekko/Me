'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Using Image where easy, standard img where complex layout
import Robot from '../components/Robot';
import Typewriter from '../components/Typewriter';
import TiltCard from '../components/TiltCard';
import MagneticButton from '../components/MagneticButton';
import SpotlightCard from '../components/SpotlightCard';
import ScrambleText from '../components/ScrambleText';
import CustomCursor from '../components/CustomCursor';       // [NEW]
import ScrollProgress from '../components/ScrollProgress';   // [NEW]
import NoiseOverlay from '../components/NoiseOverlay';       // [NEW]
import Stars from '../components/Stars';                     // [NEW]

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // Mobile menu toggle
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Scroll effects
  useEffect(() => {
    const handleScroll = () => {
      // Navbar scroll effect
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 50);

      // Active navigation highlighting
      const sections = document.querySelectorAll('section[id]');
      sections.forEach(section => {
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionTop = (section as HTMLElement).offsetTop - 100;
        const sectionId = section.getAttribute('id') || '';

        if (currentScroll > sectionTop && currentScroll <= sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Add a staggered delay based on the index of the entry in the current batch
          // Note: This isn't perfect "global" index, but works well for sections entering together
          const target = entry.target as HTMLElement;
          target.style.transitionDelay = `${index * 100}ms`;
          target.classList.add('fade-in');
          observer.unobserve(target);
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.service-card, .skill-category, .package-card, .feature-card, .project-card, .tech-icon');
    animateElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Form handling
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');

    // Get form data
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
      project: formData.get('project')
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setFormStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setFormStatus('error');
    }
  };

  return (
    <>
      <Stars />          {/* [NEW] */}
      <CustomCursor />    {/* [NEW] */}
      <ScrollProgress />  {/* [NEW] */}
      <NoiseOverlay />    {/* [NEW] */}

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="container">
          <div className="nav-content">
            <a href="#home" className="logo">LA<span className="logo-dot">.</span></a>

            <button
              className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
              id="mobileMenuToggle"
              aria-label="Toggle menu"
              onClick={toggleMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            <ul className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`} id="navMenu">
              <li><a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`} onClick={closeMobileMenu}><ScrambleText>home</ScrambleText></a></li>
              <li><a href="#about" className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} onClick={closeMobileMenu}><ScrambleText>about</ScrambleText></a></li>
              <li><a href="#work" className={`nav-link ${activeSection === 'work' ? 'active' : ''}`} onClick={closeMobileMenu}><ScrambleText>work</ScrambleText></a></li>
              <li><a href="#skills" className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`} onClick={closeMobileMenu}><ScrambleText>skills</ScrambleText></a></li>
              <li><a href="#contact" className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={closeMobileMenu}><ScrambleText>contact</ScrambleText></a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-container">
          {/* Robots Pair */}
          <Robot variant="female" className="robot-female" />
          <Robot variant="male" className="robot-male" />

          <div className="hero-split">
            {/* Left Side */}
            <div className="hero-side hero-left">
              <div className="hero-label">
                <Typewriter words={['vibe coder', 'full stack dev', 'ui/ux designer']} />
              </div>
              <p className="hero-description">
                Leveraging the power of AI to bring complex ideas to life instantly and efficiently.
              </p>
              <div className="hero-tech-tags">
                <span className="tech-tag">AI Prompting</span>
                <span className="tech-tag">Cursor</span>
                <span className="tech-tag">Vibe Coding</span>
              </div>
            </div>

            {/* Center - Photo */}
            <div className="hero-center">
              <div className="hero-image-wrapper">
                <img src="/profile.jpg" alt="Lahcen Ait bensekkour" className="hero-image" />
              </div>
              <h1 className="hero-name">Lahcen Ait bensekkour</h1>
            </div>

            {/* Right Side */}
            <div className="hero-side hero-right">
              <div className="hero-label">&lt;creator&gt;</div>
              <p className="hero-description">
                Building anything you can imagine with the unlimited potential of Artificial Intelligence.
              </p>
              <div className="hero-tech-tags">
                <span className="tech-tag">Rapid Dev</span>
                <span className="tech-tag">Innovation</span>
                <span className="tech-tag">Full Stack</span>
              </div>
            </div>
          </div>

          <div className="hero-cta">
            <MagneticButton>
              <a href="#work" className="btn btn-primary" style={{ textDecoration: 'none' }}>View My Work</a>
            </MagneticButton>
            <MagneticButton>
              <a href="#contact" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Get In Touch</a>
            </MagneticButton>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <div className="arrow-span"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section" id="about">
        <div className="container">
          <h2 className="section-title"><ScrambleText>About Me</ScrambleText></h2>
          <div className="about-content">
            <p className="about-intro">
              I'm <strong>Lahcen</strong>, a <strong>Vibe Coder</strong> and <strong>AI Creator</strong> capable of
              building anything with Artificial Intelligence.
            </p>
            <p>
              I don't just write code line by line; I orchestrate advanced AI tools to build powerful,
              beautiful, and complex web applications at lightning speed. My workflow allows me to turn
              imagination into reality faster than traditional development.
            </p>
            <p>
              Whether it's a complex platform, a creative portfolio, or a unique digital experience,
              I leverage the latest AI technologies to deliver exceptional results.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section" id="services" style={{ background: 'var(--color-bg-alt)' }}>
        <div className="container">
          <h2 className="section-title"><ScrambleText>My Expertise</ScrambleText></h2>
          <p className="section-subtitle">Specialized Technical Services</p>

          <div className="services-grid">

            {/* Service 1: WordPress */}
            <TiltCard className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.019 1.637c-5.914 0-10.741 4.796-10.741 10.732 0 4.145 2.372 7.682 5.8 9.516-.088-.797-.165-1.521-.165-2.158 0-3.033 0-5.228 1.1-9.989l-3.762-10.966h3.966l2.365 7.986c.22.846.386 1.496.386 1.496s.219-.748.438-1.496l2.459-8.151h.022l2.35-8.151h3.916l-3.9 10.879s.935 4.767 1.099 10.301c3.555-1.745 6.027-5.352 6.027-9.567 0-5.936-4.808-10.432-10.74-10.432" fill="currentColor" />
                </svg>
              </div>
              <h3>WordPress Development</h3>
              <ul className="service-list">
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Custom Theme Development</span>
                    <span className="service-desc">Pixel-perfect themes built from scratch</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Plugin Customization</span>
                    <span className="service-desc">Tailored functionality for your needs</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Performance Optimization</span>
                    <span className="service-desc">Speed, caching & core web vitals</span>
                  </div>
                </li>
              </ul>
            </TiltCard>

            {/* Service 2: SEO */}
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3>SEO Optimization</h3>
              <ul className="service-list">
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">On-Page SEO</span>
                    <span className="service-desc">Content structure & Meta Tags</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Off-Page SEO</span>
                    <span className="service-desc">High-quality Backlink Strategy</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Technical SEO</span>
                    <span className="service-desc">Schema markup & Indexing</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Service 3: AI Solutions */}
            <TiltCard className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3>AI Integration</h3>
              <ul className="service-list">
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">AI Chatbots</span>
                    <span className="service-desc">Intelligent 24/7 customer support</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Automation</span>
                    <span className="service-desc">Streamline workflows with AI agents</span>
                  </div>
                </li>
                <li>
                  <div className="service-icon-small">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <div className="service-details">
                    <span className="service-name">Content Tools</span>
                    <span className="service-desc">Generative AI for text & images</span>
                  </div>
                </li>
              </ul>
            </TiltCard>

          </div>
        </div>
      </section>

      {/* Work Section */}
      <section className="section work-section" id="work">
        <div className="container">
          <h2 className="section-title"><ScrambleText>Featured Work</ScrambleText></h2>
          <p className="section-subtitle" style={{ color: 'var(--color-text-primary)', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '0.5px' }}>
            Selected High-Impact Projects
          </p>

          <div className="work-grid">
            {/* Project 1 */}
            <TiltCard className="project-card project-featured">
              <div className="project-image">
                <img src="/planner_platform_mockup.png" alt="Plannerpdfs Platform Dashboard" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Plannerpdfs Platform</h3>
                <p className="project-type">Full-stack Web Application</p>
                <p className="project-description">
                  A comprehensive digital planner and PDF generation platform. Features include a drag-and-drop vision board builder,
                  extensive template customization options, and built-in SEO optimization for maximum visibility.
                  Built to scale and deliver high performance.
                </p>
                <div className="project-tags">
                  <span>Next.js 15</span>
                  <span>React 19</span>
                  <span>TypeScript</span>
                  <span>PDF Generation</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 2 - UIMortgage */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/uimortgage_mockup.png" alt="UiMortgage Dashboard" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>UiMortgage.com</h3>
                <p className="project-type">FinTech Dashboard</p>
                <p className="project-description">
                  A professional mortgage calculator and home loan dashboard. Features intuitive slider controls,
                  real-time limit updates, and interactive charts for visualizing loan repayment schedules.
                </p>
                <div className="project-tags">
                  <span>FinTech</span>
                  <span>Dashboard</span>
                  <span>React Charts</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="https://uimortgage.com" target="_blank" rel="noopener noreferrer" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 3 - SweetysBakery */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/sweetysbakery_mockup.png" alt="Sweetys Bakery Website" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>SweetysBakery.com</h3>
                <p className="project-type">E-Commerce / Food</p>
                <p className="project-description">
                  A delicious and inviting digital storefront for a premium bakery. Showcasing artisan breads and
                  pastries with high-quality imagery and a warm, appetizing color palette.
                </p>
                <div className="project-tags">
                  <span>E-Commerce</span>
                  <span>Branding</span>
                  <span>UI Design</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="https://sweetysbakery.com" target="_blank" rel="noopener noreferrer" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 4 - SaaS AI */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/saasai_dashboard.png" alt="SaaS AI Platform" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>SaaS.ai</h3>
                <p className="project-type">AI Platform</p>
                <p className="project-description">
                  A modern AI SaaS platform featuring a futuristic dashboard, dark mode UI, and comprehensive
                  suite of generative AI tools. Includes authentication, subscription management, and
                  interactive media generation capabilities.
                </p>
                <div className="project-tags">
                  <span>Next.js 15</span>
                  <span>AI Integration</span>
                  <span>Stripe</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="https://saasai-mauve.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 5 - AnimeActua */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/animeactua_mockup.png" alt="AnimeActua Website" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>AnimeActua</h3>
                <p className="project-type">Media / Streaming</p>
                <p className="project-description">
                  A high-energy anime news and streaming hub. Captures the vibrant aesthetic of Japanese
                  pop culture with dynamic layouts, bold typography, and an immersive user experience
                  optimized for anime fans.
                </p>
                <div className="project-tags">
                  <span>Media</span>
                  <span>Streaming</span>
                  <span>UI/UX</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="https://animeactua.com/" target="_blank" rel="noopener noreferrer" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 6 - Modern Web Design */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/modern_web_design_showcase.png" alt="Modern Web Design Showcase" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Modern Web Design</h3>
                <p className="project-type">UI/UX Design</p>
                <p className="project-description">
                  Creating visually stunning interfaces with contemporary aesthetics. This project showcases
                  advanced CSS animations, glassmorphism effects, and responsive layouts that look perfect on any device.
                  Focused on user engagement and intuitive navigation patterns.
                </p>
                <div className="project-tags">
                  <span>Design</span>
                  <span>CSS3</span>
                  <span>Animations</span>
                  <span>Figma</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project 3 - Performance Optimization */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/performance_optimization_visual.png" alt="Performance Optimization Visual" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Performance Optimization</h3>
                <p className="project-type">Web Performance</p>
                <p className="project-description">
                  Lightning-fast websites with perfect PageSpeed scores. Optimization techniques include
                  code splitting, image optimization, lazy loading, and server-side rendering strategies
                  to ensure immediate load times and excellent SEO ranking.
                </p>
                <div className="project-tags">
                  <span>Optimization</span>
                  <span>SSR</span>
                  <span>Lighthouse</span>
                  <span>Web Vitals</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Halal Business Portal */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/islamic_portfolio_halal_business.png" alt="Halal Business Portal" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Halal Business Portal</h3>
                <p className="project-type">Directory / Listing</p>
                <p className="project-description">
                  A comprehensive directory for Halal-certified businesses. Features geolocation search, user reviews, and business verification workflows to ensure trust and authenticity.
                </p>
                <div className="project-tags">
                  <span>React</span>
                  <span>Maps API</span>
                  <span>Directory</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Mosque Community App */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/islamic_portfolio_mosque.png" alt="Mosque Community App" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Mosque Connect</h3>
                <p className="project-type">Community Platform</p>
                <p className="project-description">
                  Digital platform for mosque communities including accurate prayer times, event management, donation systems, and community announcements.
                </p>
                <div className="project-tags">
                  <span>Next.js</span>
                  <span>Community</span>
                  <span>Events</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Islamic Content Hub */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/islamic_gig_main.png" alt="Islamic Content Hub" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Islamic Content Hub</h3>
                <p className="project-type">Educational / Media</p>
                <p className="project-description">
                  A rich media platform for educational Islamic content. content management system for video, audio, and articles with a focus on accessibility and user experience.
                </p>
                <div className="project-tags">
                  <span>Media</span>
                  <span>CMS</span>
                  <span>Education</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Digital Services Marketplace */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/fiverr_gig_main.png" alt="Digital Services Marketplace" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Service Exchange</h3>
                <p className="project-type">Marketplace</p>
                <p className="project-description">
                  A service exchange platform connecting freelancers with clients. Includes real-time messaging, secure payment processing, and comprehensive order tracking.
                </p>
                <div className="project-tags">
                  <span>Marketplace</span>
                  <span>Payments</span>
                  <span>Real-time</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Corporate Business Suite */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/portfolio_example_business.png" alt="Corporate Business Suite" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Corporate Suite</h3>
                <p className="project-type">Corporate Website</p>
                <p className="project-description">
                  Professional online presence for modern corporations. Features investor relations portal, dynamic careers page, and press room with a sleek, authoritative design.
                </p>
                <div className="project-tags">
                  <span>Corporate</span>
                  <span>Professional</span>
                  <span>Enterprise</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: High-Conversion Landing Page */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/portfolio_example_landing.png" alt="High-Conversion Landing Page" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Conversion Master</h3>
                <p className="project-type">Marketing / Sales</p>
                <p className="project-description">
                  Optimized landing page designed for maximum conversion rates. Implements A/B testing capability, heatmaps, and seamless analytics integration.
                </p>
                <div className="project-tags">
                  <span>Marketing</span>
                  <span>Conversion</span>
                  <span>Analytics</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: MindFlow AI (Content Generator) */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/mindflow_ai_mockup.png" alt="MindFlow AI Platform" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>MindFlow AI</h3>
                <p className="project-type">SaaS / Generative AI</p>
                <p className="project-description">
                  An advanced content generation platform for creators. Uses LLMs to draft blog posts, social media captions, and SEO-optimized articles in seconds.
                </p>
                <div className="project-tags">
                  <span>Python</span>
                  <span>FastAPI</span>
                  <span>LangChain</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: SentimentX (Crypto Analysis) */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/sentimentx_dashboard.png" alt="SentimentX Dashboard" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>SentimentX</h3>
                <p className="project-type">FinTech / Web3</p>
                <p className="project-description">
                  Real-time cryptocurrency sentiment analysis tool. Aggregates social media signals and news using NLP to predict market trends and visualize market emotion.
                </p>
                <div className="project-tags">
                  <span>Web3</span>
                  <span>NLP</span>
                  <span>D3.js</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Nexus IoT (Smart Home) */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/nexus_iot_hub.png" alt="Nexus IoT Hub" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Nexus IoT</h3>
                <p className="project-type">IoT / Smart Home</p>
                <p className="project-description">
                  A centralized control hub for smart home automation. Connects disparate devices into a unified interface with predictive energy management algorithms.
                </p>
                <div className="project-tags">
                  <span>IoT</span>
                  <span>MQTT</span>
                  <span>Raspberry Pi</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* --- Khalij Collection Landing Pages --- */}

            {/* Project: Oud and Perfumes */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/khalij_oud.png" alt="Oud Royale" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Oud Royale</h3>
                <p className="project-type">E-commerce / Luxury</p>
                <p className="project-description">
                  A high-end landing page for premium oud and perfumes. Features elegant animations, gold accents, and a sensory-focused user journey.
                </p>
                <div className="project-tags">
                  <span>Luxury</span>
                  <span>E-commerce</span>
                  <span>Animation</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Premium Dates */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/khalij_dates.png" alt="Premium Dates" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Premium Dates & Gifts</h3>
                <p className="project-type">E-commerce / Heritage</p>
                <p className="project-description">
                  A rich, textural landing page showcasing premium dates and gift boxes. Uses warm lighting and heritage-inspired storytelling associated with hospitality.
                </p>
                <div className="project-tags">
                  <span>Heritage</span>
                  <span>Food Tech</span>
                  <span>Gift Shop</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Real Estate Investment */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/khalij_real_estate.png" alt="Real Estate Investment" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Vanguard Real Estate</h3>
                <p className="project-type">Investment / Real Estate</p>
                <p className="project-description">
                  A futuristic real estate investment platform for high-net-worth individuals. Features 3D property tours, investment analytics, and a blue-gold aesthetic.
                </p>
                <div className="project-tags">
                  <span>FinTech</span>
                  <span>Real Estate</span>
                  <span>3D Tours</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>

            {/* Project: Falconry & Desert Tours */}
            <TiltCard className="project-card">
              <div className="project-image">
                <img src="/khalij_falcon.png" alt="Desert Falconry" loading="lazy" />
              </div>
              <div className="project-content">
                <h3>Desert Falconry</h3>
                <p className="project-type">Tourism / Experience</p>
                <p className="project-description">
                  An immersive booking site for exclusive falconry and desert tours. Captures the majesty of the desert with cinematic visuals and seamless booking flow.
                </p>
                <div className="project-tags">
                  <span>Tourism</span>
                  <span>Booking System</span>
                  <span>Experience</span>
                </div>
                <div className="project-links" style={{ marginTop: '1.5rem' }}>
                  <a href="#" className="btn-text" style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}>View Project &rarr;</a>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Languages and Tools Section */}
      <section className="section tech-section">
        <div className="container" style={{ maxWidth: '100%', padding: 0 }}>
          <h2 className="section-title-small"><ScrambleText>Languages and Tools</ScrambleText></h2>

          <div className="tech-wrapper">
            <div className="tech-track">
              {/* Original Set */}
              <SpotlightCard className="tech-card tech-js">
                <svg viewBox="0 0 128 128" fill="currentColor">
                  <path fill="#F0DB4F" d="M1.408 1.408h125.184v125.185H1.408z" />
                  <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.466.001-32.237z" />
                </svg>
                <div className="tech-name">JavaScript</div>
              </SpotlightCard>

              <div className="tech-card tech-react">
                <svg viewBox="0 0 128 128">
                  <g fill="#61DAFB">
                    <circle cx="64" cy="64" r="11.4" />
                    <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3-10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21.1c-1.2-2.1-2.4-4.2-3.6-6.2 3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6zm25.4 31.7c-5.7-1.1-12.4-1.9-19.7-2.3-2.5-3.4-5.2-6.9-7.9-10.3 2.7-3.4 5.4-6.8 7.9-10.2 7.1-.4 13.9-1.1 19.8-2.2 6.5 1.2 11.9 4.5 13.9 8.3-2 3.9-7.4 7.1-13.9 8.4-.1 2.9-.6 5.7-1.6 8.5z" />
                  </g>
                </svg>
                <div className="tech-name">React</div>
              </div>

              <div className="tech-card tech-next">
                <svg viewBox="0 0 128 128" fill="white">
                  <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm0 121.6C32.2 121.6 6.4 95.8 6.4 64S32.2 6.4 64 6.4s57.6 25.8 57.6 57.6-25.8 57.6-57.6 57.6zM96 92.8V35.2h-6.4v40L55.2 35.2H41.6v57.6h6.4v-40l34.4 40H96z" />
                </svg>
                <div className="tech-name">Next.js</div>
              </div>

              <div className="tech-card tech-ts">
                <svg viewBox="0 0 128 128">
                  <path fill="#007ACC" d="M2 63.91v62.5h125v-125H2zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H57.16v46.23H45.65V69.26H29.38v-5a49.19 49.19 0 01.14-5.16c.06-.08 10-.12 22-.1h21.81z" />
                </svg>
                <div className="tech-name">TypeScript</div>
              </div>

              {/* Duplicate Set for Infinite Scroll Effect */}
              <SpotlightCard className="tech-card tech-js">
                <svg viewBox="0 0 128 128" fill="currentColor">
                  <path fill="#F0DB4F" d="M1.408 1.408h125.184v125.185H1.408z" />
                  <path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.466.001-32.237z" />
                </svg>
                <div className="tech-name">JavaScript</div>
              </SpotlightCard>

              <div className="tech-card tech-react">
                <svg viewBox="0 0 128 128">
                  <g fill="#61DAFB">
                    <circle cx="64" cy="64" r="11.4" />
                    <path d="M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3-10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21.1c-1.2-2.1-2.4-4.2-3.6-6.2 3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6zm25.4 31.7c-5.7-1.1-12.4-1.9-19.7-2.3-2.5-3.4-5.2-6.9-7.9-10.3 2.7-3.4 5.4-6.8 7.9-10.2 7.1-.4 13.9-1.1 19.8-2.2 6.5 1.2 11.9 4.5 13.9 8.3-2 3.9-7.4 7.1-13.9 8.4-.1 2.9-.6 5.7-1.6 8.5z" />
                  </g>
                </svg>
                <div className="tech-name">React</div>
              </div>

              <div className="tech-card tech-next">
                <svg viewBox="0 0 128 128" fill="white">
                  <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64 64-28.7 64-64S99.3 0 64 0zm0 121.6C32.2 121.6 6.4 95.8 6.4 64S32.2 6.4 64 6.4s57.6 25.8 57.6 57.6-25.8 57.6-57.6 57.6zM96 92.8V35.2h-6.4v40L55.2 35.2H41.6v57.6h6.4v-40l34.4 40H96z" />
                </svg>
                <div className="tech-name">Next.js</div>
              </div>

              <div className="tech-card tech-ts">
                <svg viewBox="0 0 128 128">
                  <path fill="#007ACC" d="M2 63.91v62.5h125v-125H2zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H57.16v46.23H45.65V69.26H29.38v-5a49.19 49.19 0 01.14-5.16c.06-.08 10-.12 22-.1h21.81z" />
                </svg>
                <div className="tech-name">TypeScript</div>
              </div>

              <div className="tech-card tech-python">
                <svg viewBox="0 0 128 128">
                  <path fill="#3776AB" d="M64 12c-15.5 0-14.5 6.8-14.5 6.8l.1 7h15.1v2.2H49.9s-7.1-.9-9.8 6.7c-2.8 7.7 0 11.7 0 11.7l-4.5.1c-15.1 0-17.7 13.5-17.7 13.5H35v2.3h-4.9c-11.4 0-16.7-10.3-16.7-10.3 0-14.4 7-21.7 15.3-24.3 0 0-3.3-3.9-3.3-10.6 0-9.2 11.2-15.5 28.6-15.5h10zM92.7 66.8c0-8.9-8.4-15-25.2-15h-9.9v17.4h19v2.2h-31v15.2h4.5s2.9 8.2-2.3 16.7c-2.3 3.9-6.3 5.4-8.8 6.1 2.3 3 8.3 4.8 15.5 4.8 17.5 0 28.7-6.2 28.7-15.5 0-6.7-3.4-10.6-3.4-10.6 8.3-2.6 15.4-9.9 15.4-24.3 0 0-5.3-10.3-16.7-10.3H75.5v2.3h17.2s.5 4.1 0 11.1zm-70.3-7.5c-1.8 0-3.2-1.5-3.2-3.2 0-1.8 1.5-3.2 3.2-3.2 1.8 0 3.2 1.5 3.2 3.2 0 1.8-1.5 3.2-3.2 3.2zm43.3 43.6c-1.8 0-3.2-1.5-3.2-3.2s1.5-3.2 3.2-3.2c1.8 0 3.2 1.5 3.2 3.2s-1.4 3.2-3.2 3.2z" />
                  <path fill="#FFD43B" d="M64 116c15.5 0 14.5-6.8 14.5-6.8l-.1-7H63.3v-2.2h14.8s7.1.9 9.8-6.7c2.8-7.7 0-11.7 0-11.7l4.5-.1c15.1 0 17.7-13.5 17.7-13.5H93v-2.3h4.9c11.4 0 16.7 10.3 16.7 10.3 0 14.4-7 21.7-15.3 24.3 0 0 3.3 3.9 3.3 10.6 0 9.2-11.2 15.5-28.6 15.5H64zM35.3 61.2c0 8.9 8.4 15 25.2 15h9.9v-17.4h-19v-2.2h31V41.4h-4.5s-2.9-8.2 2.3-16.7c2.3-3.9 6.3-5.4 8.8-6.1-2.3-3-8.3-4.8-15.5-4.8-17.5 0-28.7 6.2-28.7 15.5 0 6.7 3.4 10.6 3.4 10.6-8.3 2.6-15.4 9.9-15.4 24.3 0 0 5.3 10.3 16.7 10.3h17.2v-2.3H35.3s-.5-4.1 0-11.1z" />
                </svg>
                <div className="tech-name">Python</div>
              </div>

              <div className="tech-card tech-tailwind">
                <svg viewBox="0 0 128 128" fill="#38BDF8">
                  <path d="M64 64c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-24c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-32 88c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-24c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm64 24c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-24c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zM32 64c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-24c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm64 0c-8.8 0-16-7.2-16-16s7.2-16 16-16 16 7.2 16 16-7.2 16-16 16zm0-24c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" />
                  <path d="M34.5 63.5C28 66 22 64.5 19 60.5c-4.5-6-1.5-13.5 5.5-19.5 6.5-5.5 15.5-8.5 22.5-3 6.5 5 5 12.5 1.5 15.5-4 3.5-9 6.5-14 10zM87 63.5c-6.5 2.5-12.5 1-15.5-3-4.5-6-1.5-13.5 5.5-19.5 6.5-5.5 15.5-8.5 22.5-3 6.5 5 5 12.5 1.5 15.5-4 3.5-9 6.5-14 10z" />
                </svg>
                <div className="tech-name">Tailwind</div>
              </div>

              <div className="tech-card tech-db">
                <svg viewBox="0 0 128 128" fill="#336791">
                  <path d="M64 16c-20 0-36 7-36 16s16 16 36 16 36-7 36-16-16-16-36-16zm0 24c-15.5 0-28-5.3-28-12s12.5-12 28-12 28 5.3 28 12-12.5 12-28 12zm0 8c-20 0-36 7-36 16v32c0 9 16 16 36 16s36-7 36-16V64c0-9-16-16-36-16zm28 48c0 6.7-12.5 12-28 12s-28-5.3-28-12V64c3.5 5 14.5 8 28 8s24.5-3 28-8v32z" />
                </svg>
                <div className="tech-name">Postgres</div>
              </div>

              <div className="tech-card tech-aws">
                <svg viewBox="0 0 128 128" fill="#FF9900">
                  <path d="M64 74c10 4 20 4 30-2 2-1.2 4-1 6 1s-1 4-2.5 5c-15 9-30 9-45 2-11-5-9-14 2-19l-4 8 13.5 5z" />
                  <path fill="#232F3E" d="M64 96c-18 0-32-8-36-16h8c4 4 14 8 28 8s24-4 28-8h8c-4 8-18 16-36 16z" />
                </svg>
                <div className="tech-name">AWS</div>
              </div>

              <div className="tech-card tech-docker">
                <svg viewBox="0 0 128 128" fill="#2496ED">
                  <path d="M70.7 67.5h6.3v17.4h-6.3V67.5zm8.9 0h6.3v17.4h-6.3V67.5zm8.9 0h6.3v17.4h-6.3V67.5zm-53.5 0h6.3v17.4h-6.3V67.5zm-8.9 0h6.3v17.4h-6.3V67.5zm26.7-20h6.3v17.4h-6.3V47.5zm8.9 0h6.3v17.4h-6.3V47.5zm-26.7 0h6.3v17.4h-6.3V47.5zm-8.9 0h6.3v17.4h-6.3V47.5zm35.6 20h6.3v17.4h-6.3V67.5zm17.9 0h6.3v17.4h-6.3V67.5zM128 98.4c-1.3-4.8-19.1-15.6-25-17.7-.3 0-.7-.1-1-.1H13.8c-1.3 0-2.3 2.1-1 3.2 4.1 3.5 12.8 11.1 19.3 16.5 7.1 5.9 57.6 15.6 77.3 11.6 8.3-1.7 15.2-6 18.6-13.5z" />
                </svg>
                <div className="tech-name">Docker</div>
              </div>

              <div className="tech-card tech-graphql">
                <svg viewBox="0 0 128 128" fill="#E10098">
                  <path d="M64 12l10.9 18.9h21.8L64 12zm0 18.9L53.1 49.8H122L64 30.9zM30.9 97.1L12 64l18.9-33.1L64 97.1 30.9 97.1zm66.2 0L64 30.9 97.1 64l-18.9 33.1zM64 116L53.1 78.2H20l36.9 37.8 7.1-7.8z" />
                  <circle cx="64" cy="64" r="12" fill="#E10098" />
                </svg>
                <div className="tech-name">GraphQL</div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills-section" id="skills">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Full Stack Stack</h3>
              <ul className="skill-list">
                <li>Next.js & React</li>
                <li>Node.js & Express</li>
                <li>JavaScript & TypeScript</li>
                <li>HTML5 & CSS3</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>AI & Integration</h3>
              <ul className="skill-list">
                <li>AI Integration</li>
                <li>AI Assistant Integration</li>
                <li>Smart Automation</li>
                <li>Vibe Coding Workflows</li>
              </ul>
            </div>

            <div className="skill-category">
              <h3>Tools & Deployment</h3>
              <ul className="skill-list">
                <li>Git & GitHub</li>
                <li>CI/CD Pipelines</li>
                <li>Vercel & Hostinger</li>
                <li>Performance Optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <h2 className="section-title"><ScrambleText>Let's Work Together</ScrambleText></h2>
          <p className="section-subtitle">Ready to bring your project to life?</p>

          <div className="contact-content">
            <div className="contact-info">
              <p className="contact-text">
                I'm passionate about creating websites that not only look great but also perform
                exceptionally well. Whether you need a simple landing page or a complex web application,
                I'm here to help bring your vision to life.
              </p>

              <div className="contact-details" style={{ margin: '2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a href="tel:0603588824" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--color-primary-glow)', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-2.2 2.2a15.17 15.17 0 01-6.59-6.59l2.2-2.21a.96.96 0 00.25-1.01A11.36 11.36 0 018.59 3.99c0-.55-.45-1-1-1H4.39c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.61c0-.55-.45-1-1-1zM5.39 4.99h1.38c.11 1.2.35 2.36.69 3.47l-1.39 1.39C5.68 8.65 5.46 6.84 5.39 4.99zm13.62 13.62c-1.85-.07-3.66-.29-4.86-.68l1.39-1.39c1.11.34 2.27.58 3.47.69v1.38z" />
                  </svg>
                  <span>0603588824</span>
                </a>
                <a href="mailto:Aitbensekkour@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--color-primary-glow)', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 600 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                  <span>Aitbensekkour@gmail.com</span>
                </a>
              </div>

              <div className="ethics-box">
                <h4>🔒 Ethical Standards</h4>
                <ul>
                  <li>❌ No gambling/casino websites</li>
                  <li>❌ No adult content</li>
                  <li>❌ No illegal projects</li>
                  <li>✅ Only halal & legitimate business</li>
                </ul>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input type="text" id="name" name="name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input type="email" id="email" name="email" required />
                </div>

                <div className="form-group">
                  <label htmlFor="project">Project Type</label>
                  <select id="project" name="project" required>
                    <option value="">Select a package</option>
                    <option value="basic">Basic - Landing Page</option>
                    <option value="standard">Standard - Professional Website</option>
                    <option value="premium">Premium - Complete Solution</option>
                    <option value="custom">Custom - Let's discuss</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Details</label>
                  <textarea id="message" name="message" rows={5} required></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {formStatus === 'success' && (
                  <p style={{ marginTop: '1rem', color: '#10b981', fontWeight: 600 }}>
                    ✅ Message sent successfully! I'll get back to you soon.
                  </p>
                )}
                {formStatus === 'error' && (
                  <p style={{ marginTop: '1rem', color: '#ef4444', fontWeight: 600 }}>
                    ❌ Failed to send message. Please try again or email directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="social-links">
              <a href="https://www.linkedin.com/in/lahcen-aitbensekkour-14b41219a" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="https://github.com/lahcen-ait" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
            <div className="footer-links" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
              <a href="/privacy" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>Privacy Policy</a>
              <a href="/terms" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>Terms of Service</a>
              <a href="/cookies" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem' }}>Cookies</a>
            </div>
            <p>&copy; {new Date().getFullYear()} Lahcen Ait bensekkour. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

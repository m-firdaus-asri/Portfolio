import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaExternalLinkAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMenuAlt3, HiOutlineX } from 'react-icons/hi';
import Skills from './components/Skills';
import './App.css';
import imanGrowScreenshot from './assets/projects/ImanGrowUI.jpeg';
import imanGrowLogo from './assets/projects/appicon.png';
import aiScopingBoardScreenshot from './assets/projects/AIScopingBoardUI.jpeg';

const navigation = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'Experience' },
  { id: 'stack', label: 'Skills' },
  { id: 'contact', label: 'Profiles' },
];

const otherProjects = [
  {
    title: 'Automotive Task Tracking & AI Fault Analysis',
    category: 'Final-year project',
    description: 'An assembly workflow app with VIN-linked task tracking, role-based validation, and productivity dashboards. A scikit-learn module identifies recurring assembly fault patterns from historical data.',
    tech: ['Flutter', 'Node.js', 'PostgreSQL', 'scikit-learn'],
    wide: true,
  },
  {
    title: 'AI Scoping Board',
    description: 'A drag-and-drop Kanban board with AI-assisted subtask generation and a REST API for managing tasks and subtasks.',
    tech: ['React', 'Express', 'MySQL'],
    href: 'https://github.com/m-firdaus-asri/AI-Scoping-Board',
    image: {
      src: aiScopingBoardScreenshot,
      alt: 'Scoping Board workspace with To do, In progress, and Done columns',
      width: 1266,
      height: 866,
    },
  },
  {
    title: 'Bookstore System',
    description: 'A bookstore admin app for managing books, authors, and categories, with validated forms and a reporting dashboard.',
    tech: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
    href: null,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="app-shell">
      <div className="noise" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label="Back to top">MF<span>.</span></a>
        <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
          {navigation.map(({ id, label }) => <button key={id} type="button" onClick={() => scrollTo(id)}>{label}</button>)}
          <a className="nav-availability" href="https://github.com/m-firdaus-asri" target="_blank" rel="noreferrer">GitHub <FaExternalLinkAlt /></a>
          <a className="nav-availability" href="https://www.linkedin.com/in/firdaus-asri-b5990715b/" target="_blank" rel="noreferrer">LinkedIn <FaExternalLinkAlt /></a>
        </nav>
        
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((current) => !current)}>
          {menuOpen ? <HiOutlineX /> : <HiMenuAlt3 />}
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <motion.div className="hero-copy" initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
            <motion.div className="eyebrow" variants={reveal}><span className="status-dot" aria-hidden="true" />Fresh graduate · Software Engineering</motion.div>
            <motion.h1 variants={reveal}>Muhammad <em>Firdaus.</em></motion.h1>
            <motion.p className="hero-intro" variants={reveal}>I’m a UNITEN graduate with internship experience in frontend development, design systems, and technical SEO at Experian. I’m seeking a full-time software engineering role.</motion.p>
            <motion.div className="hero-actions" variants={reveal}>
              <button className="button button-primary" type="button" onClick={() => scrollTo('work')}>View projects <FaArrowRight /></button>
              <a className="text-link" href="https://github.com/m-firdaus-asri" target="_blank" rel="noreferrer"><FaGithub /> View GitHub</a>
            </motion.div>
          </motion.div>

          <motion.a
            className="hero-card"
            href="#imangrow"
            aria-label="View the ImanGrow project"
            initial={{ opacity: 0, x: 40, rotate: 2 }}
            animate={{ opacity: 1, x: 0, rotate: -1.5 }}
            transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          >
            <img className="hero-card-image" src={imanGrowScreenshot} alt="" width="919" height="648" />
            <div className="hero-card-caption">
              <div><strong>ImanGrow</strong><span>Mobile app · .NET MAUI</span></div>
              <FaArrowRight aria-hidden="true" />
            </div>
          </motion.a>
        </section>

        <section className="work-section section-wrap" id="work">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} variants={reveal}>
            <h2>Selected work</h2>
            <p>Web and mobile projects covering automotive workflows, habit tracking, project planning, and inventory management.</p>
          </motion.div>

          <motion.article className="featured-project" id="imangrow" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal} transition={{ duration: 0.65 }}>
            <div className="project-visual">
              <img src={imanGrowScreenshot} alt="ImanGrow mobile app screens showing worship tracking and motivation" width="919" height="648" loading="lazy" />
            </div>
            <div className="project-copy">
              <img className="project-mark" src={imanGrowLogo} alt="" aria-hidden="true" />
              <h3>ImanGrow</h3>
              <p className="project-summary">A cross-platform companion that helps users build consistency in prayer, Quran reading, and zikr through progress tracking and gentle motivation.</p>
              <div className="project-facts">
                <div><span>Role</span><strong>Design & development</strong></div>
                <div><span>Built with</span><strong>.NET MAUI · C# · Firebase</strong></div>
              </div>
              <a className="button button-dark" href="https://github.com/m-firdaus-asri/ImanGrow" target="_blank" rel="noreferrer">View source code <FaExternalLinkAlt /></a>
            </div>
          </motion.article>

          <div className="project-list">
            {otherProjects.map((project, index) => {
              const Card = project.href ? motion.a : motion.article;
              const linkProps = project.href ? { href: project.href, target: '_blank', rel: 'noreferrer' } : {};
              return (
                <Card key={project.title} className={project.wide ? 'project-card project-card-wide' : 'project-card'} {...linkProps} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: index * 0.08 }}>
                  {project.image && (
                    <img
                      className="project-card-image"
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      loading="lazy"
                    />
                  )}
                  {project.category && <span className="project-category">{project.category}</span>}
                  <div className="project-card-heading">
                    <h3>{project.title}</h3>
                    {project.href && <FaExternalLinkAlt className="project-arrow" aria-hidden="true" />}
                  </div>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="experience-title">
          <div className="section-wrap about-layout">
            <motion.div className="about-title" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <h2 id="experience-title">Experience &amp; education</h2>
            </motion.div>
            <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
              <article className="experience-entry">
                <p className="experience-period">Jun 2026 – Sep 2026</p>
                <h3>Software Engineer Intern</h3>
                <p className="experience-organization">Experian Information Services</p>
                <p>Built directory pages and made frontend and technical SEO improvements. Contributed to the Enterprise Design System component library and the Digital Onboarding Portal demo.</p>
              </article>
              <article className="experience-entry">
                <p className="experience-period">Oct 2023 – Sep 2026</p>
                <h3>Bachelor of Computer Science (Software Engineering)</h3>
                <p className="experience-organization">Universiti Tenaga Nasional (UNITEN)</p>
                <p>CGPA 3.94 / 4.00 · Dean’s List every semester</p>
              </article>
            </motion.div>
          </div>
        </section>

        <Skills variants={reveal} />

        <section className="contact-section" id="contact">
          <motion.div className="contact-inner section-wrap" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={reveal}>
            <h2>Find me online</h2>
            <p>Browse my project repositories on GitHub or see my professional background on LinkedIn.</p>
            <div className="contact-links">
              <a className="contact-link" href="https://github.com/m-firdaus-asri" target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub <FaExternalLinkAlt className="contact-arrow" aria-hidden="true" /></a>
              <a className="contact-link" href="https://www.linkedin.com/in/firdaus-asri-b5990715b/" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn <FaExternalLinkAlt className="contact-arrow" aria-hidden="true" /></a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} Muhammad Firdaus</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button></footer>
    </div>
  );
}

export default App;

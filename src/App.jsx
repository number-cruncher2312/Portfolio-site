import React, { useState, useEffect, useRef } from 'react';
import './App.css';

/* ── Hooks ─────────────────────────────────── */

const useInView = (threshold = 0.12) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
};

const useTypewriter = (phrases) => {
  const [text, setText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (waiting) return;
    const current = phrases[phraseIdx];
    const speed = deleting ? 45 : 95;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, charIdx + 1);
        setText(next);
        setCharIdx(c => c + 1);
        if (charIdx + 1 === current.length) {
          setWaiting(true);
          setTimeout(() => { setWaiting(false); setDeleting(true); }, 2200);
        }
      } else {
        const next = current.slice(0, charIdx - 1);
        setText(next);
        setCharIdx(c => c - 1);
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx(i => (i + 1) % phrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [charIdx, deleting, phraseIdx, waiting, phrases]);

  return text;
};

/* ── Navbar ─────────────────────────────────── */

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const links = [
    { label: 'About',      id: 'about' },
    { label: 'Skills',     id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects',   id: 'projects' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        <span className="navbar-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          PT
        </span>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <button key={l.id} className="nav-link" onClick={() => scrollTo(l.id)}>
              {l.label}
            </button>
          ))}
          <a href="#contact" className="nav-cta" onClick={e => { e.preventDefault(); scrollTo('contact'); }}>
            Hire Me
          </a>
        </div>

        <button
          id="hamburger-btn"
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
};

/* ── Hero ───────────────────────────────────── */

const Hero = () => {
  const typed = useTypewriter(['Credit Risk Analyst', 'Economics Researcher', 'Quant Finance Enthusiast']);

  return (
    <section className="hero" id="hero">

      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Open to opportunities
        </div>

        <h1 className="hero-name">
          Pratyush{' '}
          <span className="gradient-text">Thakur</span>
        </h1>

        <p className="hero-typed-line">
          <span>{typed}</span>
          <span className="cursor" />
        </p>

        <p className="hero-subtitle">
          Final-year dual degree at BITS Pilani · Building toward credit risk &amp; quantitative finance
        </p>

        <div className="hero-actions">
          <button
            id="hero-projects-btn"
            className="btn-primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
          </button>
          <button
            id="hero-contact-btn"
            className="btn-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get in Touch
          </button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-num gradient-text">2027</span>
            <span className="stat-label">Graduating</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-dot" />
      </div>
    </section>
  );
};

/* ── About ──────────────────────────────────── */

const About = () => {
  const [ref, inView] = useInView();
  return (
    <section id="about" ref={ref} className={`section fade-up ${inView ? 'visible' : ''}`}>
      <div className="section-inner">
        <p className="section-label">Who I am</p>
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>

        <div className="about-grid">
          <div className="about-text">
            <p>
              Final-year dual degree student (Electronics &amp; Instrumentation + Economics) at{' '}
              <strong>BITS Pilani, Hyderabad Campus</strong>, building toward credit risk and risk analytics.
            </p>
            <p>
              Most recently built a <strong>loan default prediction system</strong> using XGBoost with
              SHAP-based explainability and an LLM-driven narrative layer via NVIDIA NIM, deployed as a
              full Streamlit application.
            </p>
            <p>
              Always interested in conversations around <strong>PD/LGD modeling</strong>, Basel frameworks,
              and where data science actually moves credit decisions.
            </p>
            <div className="about-highlight">
              "One graph, one lesson: how China stole capitalism's playbook" — exploring economic growth
              trajectories and state-market dynamics through data.
            </div>
          </div>

          <div className="about-cards">
            {[
              { icon: '📍', label: 'Location',   value: 'Bangalore, India' },
              { icon: '🎓', label: 'University',  value: 'BITS Pilani' },
              { icon: '📊', label: 'Focus Area',  value: 'Credit Risk Analytics' },
              { icon: '📅', label: 'Graduating',  value: 'May 2027' },
            ].map(c => (
              <div key={c.label} className="about-card">
                <div className="about-card-icon">{c.icon}</div>
                <div>
                  <p className="about-card-label">{c.label}</p>
                  <p className="about-card-value">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Skills ─────────────────────────────────── */

const skillGroups = [
  {
    icon: '🐍', label: 'Programming', color: '#6366f1',
    skills: ['Python', 'SQL', 'R', 'Bash'],
  },
  {
    icon: '🤖', label: 'ML / Data Science', color: '#38bdf8',
    skills: ['XGBoost', 'SHAP', 'Pandas', 'Scikit-learn', 'Streamlit', 'NVIDIA NIM'],
  },
  {
    icon: '📈', label: 'Finance & Risk', color: '#34d399',
    skills: ['Credit Risk', 'PD/LGD Modeling', 'Basel Frameworks', 'FX Benchmarking', 'Risk Assessment'],
  },
  {
    icon: '🛠️', label: 'Tools & Other', color: '#f472b6',
    skills: ['Microsoft Excel', 'Git', 'Jupyter', 'English (Fluent)'],
  },
];

const Skills = () => {
  const [ref, inView] = useInView();
  return (
    <section id="skills" ref={ref} className={`section section-alt fade-up ${inView ? 'visible' : ''}`}>
      <div className="section-inner">
        <p className="section-label">What I work with</p>
        <h2 className="section-title">Skills &amp; <span className="gradient-text">Expertise</span></h2>

        <div className="skills-grid">
          {skillGroups.map(g => (
            <div key={g.label} className="skill-group">
              <div className="skill-group-header">
                <span className="skill-group-icon">{g.icon}</span>
                <span className="skill-group-label" style={{ color: g.color }}>{g.label}</span>
              </div>
              <div className="skill-tags">
                {g.skills.map(s => (
                  <span
                    key={s}
                    className="skill-tag"
                    style={{ borderColor: g.color + '55', color: g.color }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Experience ─────────────────────────────── */

const Experience = () => {
  const [ref, inView] = useInView();
  return (
    <section id="experience" ref={ref} className={`section fade-up ${inView ? 'visible' : ''}`}>
      <div className="section-inner">
        <p className="section-label">Where I've worked</p>
        <h2 className="section-title">Work <span className="gradient-text">Experience</span></h2>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="timeline-card">
              <div className="timeline-header">
                <div className="timeline-logo">Z</div>
                <div>
                  <h3 className="timeline-role">Business Intern</h3>
                  <p className="timeline-company">Zynk · Internship</p>
                  <div className="timeline-meta">
                    <span className="timeline-badge">Jun 2025 – Jul 2025</span>
                    <span className="timeline-badge">2 months</span>
                    <span className="timeline-badge">Remote · India</span>
                  </div>
                </div>
              </div>
              <p className="timeline-desc">
                Worked on FX rate benchmarking for Zynk's cross-border payments product, building
                "golden sheet" comparisons of Zynk's rates against competitor rates. Designed Excel
                formulas and visualizations to surface pricing gaps clearly, and presented findings
                directly to senior leadership.
              </p>
              <div className="timeline-tags">
                {['Microsoft Excel', 'Competitive Analysis', 'FX Benchmarking', 'Data Visualization', 'Financial Modeling'].map(t => (
                  <span key={t} className="timeline-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Education ──────────────────────────────── */

const Education = () => {
  const [ref, inView] = useInView();
  const degrees = [
    {
      degree: 'B.E. Electronics & Instrumentation',
      type: 'Bachelor of Engineering',
      uni: 'BITS Pilani, Hyderabad Campus',
      year: 'Aug 2022 – May 2027',
      tags: ['Signal Processing', 'Control Systems', 'Embedded Systems', 'Python'],
    },
    {
      degree: 'MSc Economics',
      type: 'Master of Science',
      uni: 'BITS Pilani, Hyderabad Campus',
      year: 'Aug 2022 – May 2027',
      tags: ['Econometrics', 'Financial Modeling', 'Risk Analysis', 'Statistics'],
    },
  ];

  return (
    <section id="education" ref={ref} className={`section section-alt fade-up ${inView ? 'visible' : ''}`}>
      <div className="section-inner">
        <p className="section-label">Where I study</p>
        <h2 className="section-title"><span className="gradient-text">Education</span></h2>
        <div className="edu-grid">
          {degrees.map(d => (
            <div key={d.degree} className="edu-card">
              <div className="edu-logo">BP</div>
              <h3 className="edu-degree">{d.degree}</h3>
              <p className="edu-type">{d.type} · {d.uni}</p>
              <p className="edu-year">{d.year}</p>
              <div className="edu-tags">
                {d.tags.map(t => <span key={t} className="edu-tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Projects ───────────────────────────────── */

const Projects = () => {
  const [ref, inView] = useInView();
  return (
    <section id="projects" ref={ref} className={`section fade-up ${inView ? 'visible' : ''}`}>
      <div className="section-inner">
        <p className="section-label">What I've built</p>
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>

        <div className="project-grid">
          {/* Main featured project */}
          <div 
            className="project-card featured"
            onClick={() => window.open('https://github.com/number-cruncher2312/Credit-Risk-Predictor', '_blank')}
            style={{ cursor: 'pointer' }}
          >
            <div className="project-corner" />
            <span className="project-badge">Featured Project</span>
            <span className="project-icon">📈</span>
            <h3 className="project-title">Loan Default Predictor 🔗</h3>
            <p className="project-date">Mar 2026 – Present · BITS Pilani, Hyderabad Campus</p>
            <p className="project-desc">
              End-to-end credit risk model predicting loan default using XGBoost. Deployed as a
              three-tab Streamlit application with a SHAP-based explainability module and an
              LLM-generated narrative layer via NVIDIA NIM — translating model outputs into
              plain-language risk summaries for non-technical stakeholders.
            </p>
            <div className="project-metrics">
              <div className="metric">
                <span className="metric-val">0.87</span>
                <span className="metric-label">AUC-ROC</span>
              </div>
              <div className="metric">
                <span className="metric-val">0.73</span>
                <span className="metric-label">Gini Coeff.</span>
              </div>
              <div className="metric">
                <span className="metric-val">0.58</span>
                <span className="metric-label">KS Statistic</span>
              </div>
            </div>
            <div className="project-tags">
              {['Python', 'XGBoost', 'SHAP', 'NVIDIA NIM', 'Streamlit', 'Credit Risk'].map(t => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>
          </div>

          {/* Right column — article card */}
          <div className="activity-card">
            <p className="activity-label">📝 Featured Article</p>
            <a href="https://www.linkedin.com/pulse/one-graph-lesson-how-china-stole-capitalisms-playbook-thakur-f0hqc/" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
              <h4 className="activity-title" style={{ color: 'var(--text)' }}>
                One Graph, One Lesson: How China Stole Capitalism's Playbook 🔗
              </h4>
            </a>
            <p className="activity-excerpt">
              Picture this. It's 1970. A peasant in China is statistically identical to his counterparts
              in Tanzania and Madagascar — all three subsisting on about $300–$400, adjusted for
              Purchasing Power Parity. Fifty years later, China's GDP per capita has surpassed $12,000.
              What changed, and what can we learn from it?
            </p>
            <div className="activity-meta">
              <span>6 min read</span>
              <span className="activity-dot" />
              <span>Economics</span>
              <span className="activity-dot" />
              <span>Policy</span>
            </div>
            <div className="project-tags" style={{ marginTop: '16px' }}>
              {['Economics', 'Research', 'Policy Analysis', 'Development Economics'].map(t => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Contact ────────────────────────────────── */

const Contact = () => {
  const [ref, inView] = useInView();
  return (
    <section id="contact" ref={ref} className={`section section-alt fade-up ${inView ? 'visible' : ''}`} style={{ position: 'relative' }}>
      <div className="contact-glow" />
      <div className="section-inner">
        <div className="contact-wrapper">
          <p className="section-label">Say hello</p>
          <h2 className="section-title">Let's <span className="gradient-text">Connect</span></h2>
          <p className="contact-sub">
            Interested in credit risk, quantitative finance, or PD/LGD modeling? Always happy to
            chat — reach out anytime.
          </p>
          <div className="contact-links">
            <a
              id="linkedin-btn"
              href="https://www.linkedin.com/in/pratyush-thakur-011083201/"
              target="_blank"
              rel="noreferrer"
              className="contact-btn primary"
            >
              <span>🔗</span> LinkedIn
            </a>
            <a
              id="email-btn"
              href="mailto:Pratmaster8@gmail.com"
              className="contact-btn outline"
            >
              <span>✉️</span> Email Me
            </a>
          </div>
        </div>
      </div>
      <footer className="footer">
        <p>© 2026 Pratyush Thakur · Built with React &amp; Vite · Bangalore, India</p>
      </footer>
    </section>
  );
};

/* ── App ─────────────────────────────────────── */

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
'use client';

import { useState, useEffect, useRef } from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';
import ThemeToggle from "@/components/ThemeToggle";
import UnicornBackground from "@/components/UnicornBackground";
import { url } from 'inspector';
import { title } from 'process';

type Section = 'home' | 'projects' | 'experience' | 'skills' | 'info' | 'contact';

const sections: { id: Section; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'info', label: 'About' },
  { id: 'contact', label: 'Contact' },
];;

const skillGroups: { category: string; items: string }[] = [
  { category: 'Programming', items: 'Python, SQL, Java' },
  { category: 'Machine Learning', items: 'Natural Language Processing, Scikit-learn, XGBoost, LightGBM, Optuna, SHAP, Feature Engineering, Transformer, Model Evaluation, PyTorch' },
  { category: 'Generative AI', items: 'LLM Prompting, RAG, Agentic Reasoning, Multi-step Task Automation, Few-shot Adaptation' },
  { category: 'Statistics & Analysis', items: 'EDA, Hypothesis Testing (t-test, ANOVA, Z-score), A/B Testing, Pandas, NumPy, SciPy' },
  { category: 'Data Engineering', items: 'MySQL, PySpark, Databricks, Delta Lake, Azure Data Factory, Unity Catalog, Azure SQL, ETL, Query Optimization, Data Modeling' },
  { category: 'Visualization', items: 'Power BI, Tableau, Matplotlib, Seaborn' },
  { category: 'Cloud & Tools', items: 'Azure, AWS, Docker, Git, GitHub, GitHub Actions/ CI/CD, Postman, Jupyter Notebook, VS Code, Pycharm' }
];

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isIdle, setIsIdle] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleSectionChange = (section: Section) => {
    if (section === activeSection || isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSection(section);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 400);
  };

  useEffect(() => {
    let lastMoveTime = Date.now();

    const handleMouseMove = () => {
      const now = Date.now();
      if (now - lastMoveTime < 100) return;
      lastMoveTime = now;

      setIsIdle(false);

      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }

      idleTimerRef.current = setTimeout(() => {
        setIsIdle(true);
      }, 5000);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (idleTimerRef.current) {
        clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showLoader && (
        <div className="loading-overlay">
          <span>Kanhaiya Chaudhari | Portfolio</span>
        </div>
      )}

      {/* Full viewport background */}
      <div className="fixed inset-0 -z-10" style={{ background: 'var(--background)' }} />

      {/* Content container with border */}
      <div className="fixed inset-6 md:inset-8 lg:inset-10 overflow-hidden" style={{ borderColor: 'var(--foreground)', borderWidth: '0.5px', borderStyle: 'solid' }}>
        <UnicornBackground isIdle={isIdle} />

        {/* Header - top left */}
        <div className="absolute top-6 left-6 z-50">
          <h1 className="text-[2.5rem] sm:text-[48px] leading-[1.1] font-light tracking-tight mb-1 sm:mb-2" style={{ color: 'var(--foreground)' }}>
            Kanhaiya Chaudhari
          </h1>
          <h2 className="text-sm sm:text-[16px] tracking-tight opacity-70 sm:opacity-80 font-light" style={{ color: 'var(--foreground)' }}>
            Software Engineer focused on Data & AI/ML
          </h2>
        </div>

        {/* Resume + Theme Toggle */}
        <div className="absolute bottom-6 sm:bottom-auto sm:top-6 right-6 z-50 flex items-center gap-5">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-base tracking-tight hover:opacity-70"
            style={{ color: 'var(--foreground)' }}
          >
            Resume
          </a>
          <ThemeToggle />
        </div>

        {/* Navigation - left side, below header */}
        <nav className="absolute left-6 top-[120px] sm:top-[140px] z-50 flex flex-col gap-3">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleSectionChange(id)}
              className="text-left text-sm tracking-tight transition-opacity hover:opacity-100 py-0.5"
              style={{ color: 'var(--foreground)' }}
            >
              {activeSection === id ? (
                <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--foreground)' }} />
              ) : (
                <span className="opacity-60">{label}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Content area */}
        <div className="absolute inset-0 z-10">
          {/* HOME */}
          <div
            className={`section-content ${activeSection === 'home' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="max-w-[140px] sm:max-w-[320px] text-right">
                <p className="text-[16px] sm:text-[18px] leading-[1.7] tracking-tight opacity-70 font-light" style={{ color: 'var(--foreground)' }}>
                  Let Ai act and Data Speak.<br />
                  I build the systems that connect them.<br />
                  Finding pattern others often overlook.<br />
                  Turning raw data into decisions that matter.<br />
                </p>
              </div>
            </div>
          </div>

          {/* PROJECTS */}
          <div
            className={`section-content ${activeSection === 'projects' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="text-right space-y-8 sm:space-y-10">
                {[
                  { title: "Caresync", tech: "Python/Postgresql/Azure Data Factory/Microsoft Azure/Apache Spark/Azure DataBricks", date: "2026-Present", url: "https://github.com/ikanhaiya25/Caresync.git"
                  },
                  { title: "Revenue Model analysis and rsme", tech: "Python/Pandas/Numpy/Scikit-learn/LightGBM/XGBoost/Optuna/SHAP", date: "2026", url: "https://github.com/ikanhaiya25/Revenue_model_rsme.git" },
                  { title: "Taxi Fare Analysis and Fare Behavior", tech: "Python/Pandas/Numpy/Scikit-learn/Scipy/XGBoost", date: "2026", url: "https://github.com/ikanhaiya25/Taxi-Fare-Analysis-and-Fare-Behavior.git" },
                  { title: "User Funnel & Conversion Analytics", date: "2025", tech: "Python/SQL/Power BI" },
                ].map((project, i) => (
                  <a
                    key={i}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group"
                  >
                    <h3 className="text-[1.5rem] sm:text-[2.5rem] lg:text-[2rem] leading-[1.5] font-light tracking-tight mb-1 group-hover:opacity-60 transition-opacity" style={{ color: 'var(--foreground)' }}>
                      {project.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs tracking-tight opacity-50" style={{ color: 'var(--foreground)' }}>
                      {project.tech} - {project.date}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* EXPERIENCE */}
          <div
            className={`section-content ${activeSection === 'experience' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="text-right space-y-8 sm:space-y-10">

                <div>
                  <h3
                    className="text-[1.5rem] sm:text-[2.5rem] lg:text-[2rem] leading-[1.5] font-light tracking-tight mb-1"
                    style={{ color: 'var(--foreground)' }}
                  >
                    Data Analyst Intern
                  </h3>
                  <p
                    className="text-[11px] sm:text-xs tracking-tight opacity-50"
                    style={{ color: 'var(--foreground)' }}
                  >
                    Ai Variant | Nov/2025 - Apr/2026
                  </p>
                </div>

                <div>
                  <h3
                    className="text-[1.5rem] sm:text-[2.5rem] lg:text-[2rem] leading-[1.5] font-light tracking-tight mb-1"
                    style={{ color: 'var(--foreground)' }}
                  >
                    Freelancer
                  </h3>
                  <p
                    className="text-[11px] sm:text-xs tracking-tight opacity-50"
                    style={{ color: 'var(--foreground)' }}
                  >
                    2025-Present
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* SKILLS */}
          <div
            className={`section-content ${activeSection === 'skills' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="text-right space-y-6 sm:space-y-8 max-w-[220px] sm:max-w-[420px]">
                {skillGroups.map((group, i) => (
                  <div key={i}>
                    <h3
                      className="text-[1.1rem] sm:text-[1.5rem] leading-[1.7] font-light tracking-tight mb-1"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {group.category}
                    </h3>
                    <p
                      className="text-[11px] sm:text-xs tracking-tight opacity-50"
                      style={{ color: 'var(--foreground)' }}
                    >
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ABOUT */}
          <div
            className={`section-content ${activeSection === 'info' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="text-right max-w-[140px] sm:max-w-[400px]">
                <p className="text-[15px] sm:text-[16px] leading-[1.7] tracking-tight opacity-80 mb-8 font-light" style={{ color: 'var(--foreground)' }}>
                  Strong data work speaks through clarity, not noise.<br />
                  It just makes decisions clearer and easier.
                </p>
                <p className="text-[13px] sm:text-[14px] leading-[1.7] tracking-tight opacity-60 font-light" style={{ color: 'var(--foreground)' }}>
                  I work across the parts of the data stack that usually get split into four different job titles. Cleaning and modeling data as an analyst, building pipelines as an engineer, training models that hold up outside a notebook, and now applying LLMs to actually reason over data instead of just displaying it.
                  That range isn't accidental, I picked up each skill because the last problem needed it. I'm currently looking for a full-time role where that breadth is useful: data analyst, data engineer, data scientist, ML engineer, or AI/ML engineer. If your team needs someone who won't need much ramp-up on any layer of that stack, let's talk.
                </p>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div
            className={`section-content ${activeSection === 'contact' && !isTransitioning ? 'section-active' : 'section-hidden'}`}
          >
            <div className="absolute top-0 bottom-0 left-0 right-10 sm:right-10 lg:right-10 flex items-center justify-end">
              <div className="text-right max-w-[320px]">
                <h2 className="font-light tracking-tight mb-3" style={{ color: 'var(--foreground)', fontSize: '40px' }}>
                  Let&apos;s Connect
                </h2>
                <p className="tracking-tight opacity-70 mb-6" style={{ color: 'var(--foreground)', fontSize: '14px', lineHeight: '1.6' }}>
                  Available for freelance & collaborations.<br />
                  Let&apos;s create something exceptional.
                </p>

                <div className="space-y-3">
                  <a
                    href="mailto:kanhaiyaschaudhari@gmail.com"
                    className="flex items-center justify-end gap-3 py-2.5 hover:opacity-70 transition-opacity group min-h-[44px]"
                  >
                    <span className="tracking-tight" style={{ color: 'var(--foreground)', fontSize: '14px' }}>
                      kanhaiyaschaudhari@gmail.com
                    </span>
                    <Mail size={18} style={{ color: 'var(--foreground)' }} className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/ikanhaiya/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-end gap-3 py-2.5 hover:opacity-70 transition-opacity group min-h-[44px]"
                  >
                    <span className="tracking-tight" style={{ color: 'var(--foreground)', fontSize: '14px' }}>
                      @ikanhaiya
                    </span>
                    <Linkedin size={18} style={{ color: 'var(--foreground)' }} className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>

                  {/* <a
                    href="https://twitter.com/0xaaronjager"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-end gap-3 py-2.5 hover:opacity-70 transition-opacity group min-h-[44px]"
                  >
                    <span className="tracking-tight" style={{ color: 'var(--foreground)', fontSize: '14px' }}>
                      @0xaaronjager
                    </span>
                    <Twitter size={18} style={{ color: 'var(--foreground)' }} className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a> */}

                  <a
                    href="https://github.com/ikanhaiya25"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-end gap-3 py-2.5 hover:opacity-70 transition-opacity group min-h-[44px]"
                  >
                    <span className="tracking-tight" style={{ color: 'var(--foreground)', fontSize: '14px' }}>
                      ikanhaiya25
                    </span>
                    <Github size={18} style={{ color: 'var(--foreground)' }} className="opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
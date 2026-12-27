import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import TypeWriter from '../components/TypeWriter';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [featured, setFeatured] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    api.get('/profile').then((res) => setProfile(res.data.data)).catch(() => setProfile(null));
    api.get('/projects?featured=true').then((res) => setFeatured(res.data.data.slice(0, 3))).catch(() => {});
    // services come from profile route default if present
  }, []);

  useEffect(() => {
    if (profile?.services) setServices(profile.services);
  }, [profile]);

  const roles = ['ML Engineer 🤖', 'Deep Learning Engineer 🧠', 'Computer Vision & NLP 💻', 'BSCS @ Bahria University 🎓'];

  return (
    <>
      {/* ================= HERO ================= */}
      <header className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="hero-badge">
                <span className="pulse" /> Available for internships & freelance
              </span>
              <h1>
                Hi, I'm <span className="grad-text">{profile?.name || 'Adil Bilal'}</span>
              </h1>
              <div className="hero-role mono">
                <TypeWriter words={roles} />
              </div>
              <p className="lead">
                {profile?.about ||
                  "I'm Adil Bilal — an ML/DL Engineer and BSCS student at Bahria University, Lahore Campus. I design, train and deploy intelligent systems that turn raw data into real-world impact."}
              </p>
              <div className="hero-actions">
                <Link to="/projects" className="btn btn-primary">View My Work →</Link>
                <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
                {profile?.resumeLink && (
                  <a href={profile.resumeLink} target="_blank" rel="noreferrer" className="btn btn-outline">
                    ⬇ Resume
                  </a>
                )}
              </div>
              <div className="hero-socials">
                {profile?.social?.github && (
                  <a href={profile.social.github} target="_blank" rel="noreferrer" title="GitHub">⌥ GitHub</a>
                )}
                {profile?.social?.linkedin && (
                  <a href={profile.social.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">in LinkedIn</a>
                )}
                {profile?.social?.kaggle && (
                  <a href={profile.social.kaggle} target="_blank" rel="noreferrer" title="Kaggle">📈 Kaggle</a>
                )}
              </div>
            </div>

            <div className="hero-visual">
              <div className="terminal">
                <div className="terminal-bar">
                  <span className="tb-red" /><span className="tb-yellow" /><span className="tb-green" />
                </div>
                <div className="terminal-body">
                  <div><span className="t-purple">adil@bahria</span>:<span className="t-accent">~/ml-lab</span>$ python train.py</div>
                  <div className="t-muted">&gt;&gt; Loading dataset ... 24,512 samples ✓</div>
                  <div className="t-muted">&gt;&gt; Epoch 42/50 — loss: 0.031 — acc: <span className="t-green">97.4%</span></div>
                  <div className="t-muted">&gt;&gt; Model saved → best_model.pt ✓</div>
                  <div><span className="t-purple">adil@bahria</span>:<span className="t-accent">~/ml-lab</span>$ deploy --prod</div>
                  <div className="t-green">✔ API live at https://model.adilbilal.dev</div>
                  <div><span className="t-purple">adil@bahria</span>:<span className="t-accent">~/ml-lab</span>$ <span className="cursor">▊</span></div>
                </div>
              </div>
            </div>
          </div>

          {(profile?.stats || []).length > 0 && (
            <div className="stats-row">
              {profile.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 90}>
                  <div className="stat-card">
                    <div className="stat-value grad-text">{s.value}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* ================= SERVICES ================= */}
      <section className="section" id="services">
        <div className="container">
          <Reveal>
            <h2 className="section-title">What I <span className="grad-text">Do</span></h2>
            <p className="section-sub">From research notebooks to production APIs — here's how I can help.</p>
          </Reveal>
          <div className="services-grid">
            {(services.length ? services : DEFAULT_SERVICES).map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="card">
                  <div className="service-icon">{s.icon}</div>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <Reveal>
            <h2 className="section-title">Featured <span className="grad-text">Projects</span></h2>
            <p className="section-sub">A selection of my recent machine learning & engineering work.</p>
          </Reveal>
          {featured.length === 0 ? (
            <div className="loader-wrap"><div className="spinner" /></div>
          ) : (
            <div className="projects-grid">
              {featured.map((p, i) => (
                <Reveal key={p._id} delay={i * 110}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/projects" className="btn btn-outline">See All Projects →</Link>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="card" style={{ textAlign: 'center', padding: '60px 28px' }}>
              <h2 className="section-title">Let's Build Something <span className="grad-text">Intelligent</span></h2>
              <p className="section-sub" style={{ margin: '10px auto 30px' }}>
                Have a dataset, a model idea, or an AI problem? I'm open to collaborations, internships and freelance projects.
              </p>
              <Link to="/contact" className="btn btn-primary">Start a Conversation ✉</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const DEFAULT_SERVICES = [
  { icon: '🧠', title: 'Machine Learning Solutions', description: 'Custom supervised/unsupervised models for prediction, classification and recommendation tasks.' },
  { icon: '👁️', title: 'Deep Learning & Computer Vision', description: 'CNNs, Transformers and YOLO-based models for image recognition, detection and segmentation.' },
  { icon: '💬', title: 'NLP & LLM Applications', description: 'Text analytics, chatbots, RAG pipelines and fine-tuning of large language models.' },
  { icon: '⚙️', title: 'MLOps & Deployment', description: 'Production-grade model APIs with FastAPI/Docker, monitoring and CI/CD for ML workflows.' },
];

import { useEffect, useState } from 'react';
import api from '../api';
import Reveal from '../components/Reveal';

const SKILL_CATEGORIES = ['All', 'Programming', 'Machine Learning', 'Deep Learning', 'Data', 'Web', 'Tools'];

export default function About() {
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [activeCat, setActiveCat] = useState('All');

  useEffect(() => {
    api.get('/profile').then((res) => setProfile(res.data.data)).catch(() => {});
    api.get('/skills').then((res) => setSkills(res.data.data)).catch(() => {});
    api.get('/experiences').then((res) => setExperiences(res.data.data)).catch(() => {});
  }, []);

  const filteredSkills = activeCat === 'All' ? skills : skills.filter((s) => s.category === activeCat);

  return (
    <>
      {/* ===== About / Bio ===== */}
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <Reveal>
            <h1 className="section-title">About <span className="grad-text">Me</span></h1>
            <p className="section-sub">The person behind the models.</p>
          </Reveal>
          <div className="about-grid">
            <Reveal>
              <div>
                <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
                  {profile?.about ||
                    "I'm Adil Bilal, a Machine Learning / Deep Learning Engineer currently pursuing my BS in Computer Science (BSCS) at Bahria University, Lahore Campus."}
                </p>
                <p style={{ color: 'var(--muted)', marginBottom: 16 }}>
                  My journey started with curiosity about how machines learn — and turned into building
                  production-grade AI: computer vision systems, NLP pipelines, and deployed ML APIs.
                  I love the full lifecycle: cleaning messy data, designing architectures, squeezing out
                  the last percent of accuracy, and shipping models that real users touch.
                </p>
                <ul className="about-points">
                  <li>🎓 BSCS — Bahria University, Lahore Campus</li>
                  <li>🧠 Focus: Deep Learning · Computer Vision · NLP · MLOps</li>
                  <li>🐍 Primary stack: Python, PyTorch, TensorFlow, FastAPI</li>
                  <li>🌐 Also fluent in the MERN stack for shipping demos & tools</li>
                  <li>📍 {profile?.location || 'Lahore, Pakistan'}</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="card code-card"><span className="code-key">const</span> <span className="code-prop">adil</span> = &#123;
  <span className="code-prop">name</span>: <span className="code-str">"{profile?.name || 'Adil Bilal'}"</span>,
  <span className="code-prop">role</span>: <span className="code-str">"{profile?.title || 'ML/DL Engineer'}"</span>,
  <span className="code-prop">degree</span>: <span className="code-str">"BSCS"</span>,
  <span className="code-prop">university</span>: <span className="code-str">"Bahria University, Lahore Campus"</span>,
  <span className="code-prop">passions</span>: [<span className="code-str">"Deep Learning"</span>, <span className="code-str">"Computer Vision"</span>, <span className="code-str">"NLP"</span>],
  <span className="code-prop">currentlyLearning</span>: [<span className="code-str">"LLM fine-tuning"</span>, <span className="code-str">"MLOps"</span>],
  <span className="code-prop">openToWork</span>: <span className="code-key">true</span>,
&#125;;</div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Skills ===== */}
      <section className="section" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <Reveal>
            <h2 className="section-title">Skills & <span className="grad-text">Expertise</span></h2>
            <p className="section-sub">Tools and technologies I use to build intelligent systems.</p>
          </Reveal>
          <div className="skills-layout">
            <div className="skill-cats">
              {SKILL_CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={`skill-cat-btn ${activeCat === c ? 'active' : ''}`}
                  onClick={() => setActiveCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="skills-grid">
              {filteredSkills.map((s) => (
                <div key={s._id} className="card" style={{ padding: 18 }}>
                  <div className="skill-name">
                    {s.name}
                    <span className="skill-pct">{s.proficiency}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${s.proficiency}%` }} />
                  </div>
                </div>
              ))}
              {skills.length === 0 && (
                <div className="empty-state">Loading skills… (run <code className="mono">npm run seed</code> if empty)</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Experience & Education Timeline ===== */}
      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section-title">Experience & <span className="grad-text">Education</span></h2>
            <p className="section-sub">My academic and professional timeline so far.</p>
          </Reveal>
          <div className="timeline">
            {experiences.map((e, i) => (
              <Reveal key={e._id} delay={i * 90}>
                <div className="card timeline-item" style={{ marginBottom: 36 }}>
                  <div className="timeline-date">
                    {e.startDate} — {e.current ? 'Present' : e.endDate} ·{' '}
                    <span className={`badge ${e.type === 'Education' ? 'badge-green' : 'badge-blue'}`}>{e.type}</span>
                  </div>
                  <h3 className="timeline-role">{e.role}</h3>
                  <div className="timeline-company">
                    {e.company} {e.location ? `· ${e.location}` : ''}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{e.description}</p>
                  {(e.bullets || []).length > 0 && (
                    <ul className="timeline-bullets">
                      {e.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
            {experiences.length === 0 && (
              <div className="empty-state">Loading timeline… (run <code className="mono">npm run seed</code> if empty)</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

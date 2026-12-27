import { useEffect, useState } from 'react';
import api from '../api';
import ProjectCard from '../components/ProjectCard';
import Reveal from '../components/Reveal';

const CATEGORIES = ['All', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Web', 'Other'];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .get(`/projects?category=${encodeURIComponent(category)}`)
      .then((res) => setProjects(res.data.data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load projects. Is the API running?'))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <Reveal>
          <h1 className="section-title">My <span className="grad-text">Projects</span></h1>
          <p className="section-sub">
            Machine learning, deep learning and full-stack work — filter by domain to explore.
          </p>
        </Reveal>

        <div className="filter-bar">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`filter-btn ${category === c ? 'active' : ''}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {error && <div className="form-msg err">{error}</div>}
        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : projects.length === 0 ? (
          <div className="empty-state">No projects in this category yet. Seed the database with <code className="mono">npm run seed</code>.</div>
        ) : (
          <div className="projects-grid">
            {projects.map((p, i) => (
              <Reveal key={p._id} delay={(i % 3) * 90}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

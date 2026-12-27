const CATEGORY_ICONS = {
  'Machine Learning': '📊',
  'Deep Learning': '🧠',
  'Computer Vision': '👁️',
  NLP: '💬',
  Web: '🌐',
  Other: '⚡',
};

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="project-thumb">
        {project.image ? (
          <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span>{CATEGORY_ICONS[project.category] || '⚡'}</span>
        )}
        <span className="project-cat">{project.category}</span>
      </div>
      <div className="project-body">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>
        <div className="tech-tags">
          {(project.technologies || []).map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>
        <div className="project-links">
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noreferrer">⌥ GitHub</a>
          )}
          {project.demoLink && (
            <a href={project.demoLink} target="_blank" rel="noreferrer">↗ Live Demo</a>
          )}
          {!project.githubLink && !project.demoLink && (
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Private repo</span>
          )}
        </div>
      </div>
    </article>
  );
}

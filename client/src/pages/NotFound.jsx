import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section" style={{ paddingTop: 180, textAlign: 'center' }}>
      <div className="container">
        <h1 className="section-title grad-text" style={{ fontSize: '5rem' }}>404</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 30 }}>
          This page overfitted to training data and failed to generalize. 🤖
        </p>
        <Link to="/" className="btn btn-primary">← Back Home</Link>
      </div>
    </section>
  );
}

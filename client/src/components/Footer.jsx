import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-note">
          © {new Date().getFullYear()} <strong>Adil Bilal</strong> — ML/DL Engineer · Built with the MERN Stack 🚀
        </p>
        <div className="footer-links">
          <a href="https://github.com/adilbilal" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/adilbilal" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://kaggle.com/adilbilal" target="_blank" rel="noreferrer">Kaggle</a>
          <Link to="/admin/login">Admin</Link>
        </div>
      </div>
    </footer>
  );
}

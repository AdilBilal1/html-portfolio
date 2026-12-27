import { useEffect, useState } from 'react';
import api from '../api';
import Reveal from '../components/Reveal';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function Contact() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api.get('/profile').then((res) => setProfile(res.data.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      return setStatus({ type: 'err', msg: 'Please fill in your name and message.' });
    }
    if (!EMAIL_RE.test(form.email)) {
      return setStatus({ type: 'err', msg: 'Please provide a valid email address.' });
    }
    setSending(true);
    setStatus({ type: '', msg: '' });
    try {
      const res = await api.post('/contact', form);
      setStatus({ type: 'ok', msg: res.data.message || 'Message sent successfully!' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'err', msg: err.response?.data?.message || 'Failed to send message. Try again later.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <Reveal>
          <h1 className="section-title">Get in <span className="grad-text">Touch</span></h1>
          <p className="section-sub">
            Have a project, internship opportunity or question? Drop me a message — I usually reply within 24 hours.
          </p>
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <div>
              <div className="contact-info-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">
                    <a href={`mailto:${profile?.email || 'adilbilal@example.com'}`}>
                      {profile?.email || 'adilbilal@example.com'}
                    </a>
                  </div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">📍</div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">{profile?.location || 'Lahore, Pakistan'}</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">🎓</div>
                <div>
                  <div className="contact-label">University</div>
                  <div className="contact-value">Bahria University, Lahore Campus (BSCS)</div>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon">💼</div>
                <div>
                  <div className="contact-label">Availability</div>
                  <div className="contact-value" style={{ color: 'var(--success)' }}>
                    Open to internships & freelance ML work
                  </div>
                </div>
              </div>
              <div className="hero-socials" style={{ marginTop: 10 }}>
                {profile?.social?.github && <a href={profile.social.github} target="_blank" rel="noreferrer">⌥ GitHub</a>}
                {profile?.social?.linkedin && <a href={profile.social.linkedin} target="_blank" rel="noreferrer">in LinkedIn</a>}
                {profile?.social?.kaggle && <a href={profile.social.kaggle} target="_blank" rel="noreferrer">📈 Kaggle</a>}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="card" onSubmit={handleSubmit} noValidate>
              {status.msg && <div className={`form-msg ${status.type === 'ok' ? 'ok' : 'err'}`}>{status.msg}</div>}
              <div className="grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name *</label>
                  <input id="name" name="name" className="form-input" value={form.name} onChange={handleChange} placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Your Email *</label>
                  <input id="email" name="email" type="email" className="form-input" value={form.email} onChange={handleChange} placeholder="john@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input id="subject" name="subject" className="form-input" value={form.subject} onChange={handleChange} placeholder="ML project collaboration" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea id="message" name="message" className="form-textarea" value={form.message} onChange={handleChange} placeholder="Tell me about your project or opportunity..." />
              </div>
              <button type="submit" className="btn btn-primary" disabled={sending}>
                {sending ? 'Sending…' : 'Send Message ✉'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

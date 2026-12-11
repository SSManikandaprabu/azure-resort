import { useState } from 'react';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('Please enter a valid email address.');
      return;
    }
    setStatus('Welcome to the AZURE Private Circle.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">AZURE</div>
            <div className="footer-tagline">Beyond the ordinary.</div>
            <p className="footer-desc">
              An ultra-luxury private island sanctuary set within a protected coral lagoon in
              Noonu Atoll, Republic of Maldives.
            </p>
          </div>

          <div>
            <div className="footer-heading">Sanctuary &amp; Contact</div>
            <ul className="footer-list">
              <li>
                <MapPin size={14} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--champagne-gold)' }} />
                Noonu Atoll, 20012, Maldives
              </li>
              <li>
                <Phone size={14} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--champagne-gold)' }} />
                +960 656 8800
              </li>
              <li>
                <Mail size={14} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--champagne-gold)' }} />
                concierge@azuremaldives.com
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={14} style={{ display: 'inline', marginRight: '0.5rem', color: 'var(--champagne-gold)' }} />
                  @azuremaldives
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-list">
              <li>
                <a href="#island" onClick={(e) => { e.preventDefault(); onNavigate('#island'); }}>
                  The Island
                </a>
              </li>
              <li>
                <a href="#villas" onClick={(e) => { e.preventDefault(); onNavigate('#villas'); }}>
                  Private Villas
                </a>
              </li>
              <li>
                <a href="#ocean" onClick={(e) => { e.preventDefault(); onNavigate('#ocean'); }}>
                  Ocean Experiences
                </a>
              </li>
              <li>
                <a href="#dining" onClick={(e) => { e.preventDefault(); onNavigate('#dining'); }}>
                  Fine Dining
                </a>
              </li>
              <li>
                <a href="#reserve" onClick={(e) => { e.preventDefault(); onNavigate('#reserve'); }}>
                  Reservations
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Private Dispatch</div>
            <p className="footer-desc">
              Receive seasonal island invitations, private yacht charters, and culinary residencies.
            </p>
            <form className="footer-newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                className="footer-input"
                placeholder="Your email address"
                aria-label="Email address for newsletter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="footer-sub-btn" aria-label="Subscribe">
                <ArrowRight size={16} />
              </button>
            </form>
            {status && <div className="footer-sub-msg">{status}</div>}
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} AZURE Private Island Resort. All rights reserved.</div>
          <div className="footer-legal">
            <a href="#reserve" onClick={(e) => { e.preventDefault(); onNavigate('#reserve'); }}>
              Reservations Policy
            </a>
            <a href="#island" onClick={(e) => { e.preventDefault(); onNavigate('#island'); }}>
              Privacy &amp; Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

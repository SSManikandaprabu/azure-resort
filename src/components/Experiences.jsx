import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EXPERIENCES } from '../data/resortData';
import './Experiences.css';

export default function Experiences() {
  const stripRef = useRef(null);
  const [selectedExp, setSelectedExp] = useState(null);

  const scrollStrip = (direction) => {
    if (!stripRef.current) return;
    const step = Math.min(460, window.innerWidth * 0.78);
    stripRef.current.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleConciergeRequest = () => {
    setSelectedExp(null);
    const reserveEl = document.querySelector('#reserve');
    if (reserveEl) reserveEl.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="experiences" className="experiences-section">
      <div className="container experiences-header">
        <div>
          <div className="eyebrow">07 · Unforgettable Experiences</div>
          <h2 className="display-title experiences-title">
            Curated Moments
            <br />
            Beyond Time.
          </h2>
        </div>

        <div className="experiences-controls">
          <button
            type="button"
            className="exp-nav-btn"
            aria-label="Scroll experiences left"
            onClick={() => scrollStrip(-1)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="exp-nav-btn"
            aria-label="Scroll experiences right"
            onClick={() => scrollStrip(1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div ref={stripRef} className="experiences-strip">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="exp-card"
            data-cursor="Explore"
            onClick={() => setSelectedExp(exp)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedExp(exp);
              }
            }}
            style={{ cursor: 'pointer' }}
          >
            <div className="exp-media">
              <img src={exp.image} alt={exp.title} className="exp-img" />
              <div className="exp-overlay" />
              <span className="exp-tag">{exp.tag}</span>

              <div className="exp-content">
                <div className="exp-duration">{exp.duration}</div>
                <h3 className="exp-title">{exp.title}</h3>
                <p className="exp-desc">{exp.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedExp && (
        <div
          className="villa-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedExp.title}
          onClick={() => setSelectedExp(null)}
        >
          <div className="villa-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="villa-modal-close"
              aria-label="Close experience details"
              onClick={() => setSelectedExp(null)}
            >
              <X size={18} />
            </button>

            <div className="villa-modal-media">
              <img src={selectedExp.image} alt={selectedExp.title} />
            </div>

            <div className="villa-modal-content">
              <div className="villa-tagline">
                {selectedExp.tag} · {selectedExp.duration}
              </div>
              <h3 className="villa-name" style={{ fontSize: '2.2rem' }}>
                {selectedExp.title}
              </h3>
              <p className="villa-desc" style={{ marginBottom: '2rem', flex: 'initial' }}>
                {selectedExp.description} Our island concierge tailors every detail—from private
                vessel provisioning to timing with the golden-hour tide.
              </p>

              <button
                type="button"
                className="btn-luxury btn-luxury-solid"
                onClick={handleConciergeRequest}
              >
                <span>Curate With Your Stay</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

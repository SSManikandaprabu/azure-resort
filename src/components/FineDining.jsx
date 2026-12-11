import { useState } from 'react';
import { DINING_VENUES } from '../data/resortData';
import './FineDining.css';

export default function FineDining() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = DINING_VENUES[activeIndex];

  return (
    <section id="dining" className="dining-section">
      <div className="container">
        <div className="dining-header">
          <div className="eyebrow">05 · Fine Dining</div>
          <h2 className="display-title dining-title">
            An Extraordinary Taste
            <br />
            of Paradise.
          </h2>
        </div>

        <div className="dining-showcase">
          <div className="dining-stage">
            {DINING_VENUES.map((venue, idx) => (
              <img
                key={venue.id}
                src={venue.image}
                alt={venue.name}
                className={`dining-stage-img ${idx === activeIndex ? 'active' : ''}`}
              />
            ))}
            <div className="dining-stage-glow" />
            <div className="dining-stage-badge">
              <span>{current.course}</span>
              <strong>{current.name}</strong>
            </div>
          </div>

          <div className="dining-list" role="tablist" aria-label="Dining Experiences">
            {DINING_VENUES.map((venue, idx) => (
              <button
                key={venue.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`dining-item ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="dining-item-course">{venue.course}</div>
                <div className="dining-item-name">{venue.name}</div>
                <p className="dining-item-desc">{venue.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

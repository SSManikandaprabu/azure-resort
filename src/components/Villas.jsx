import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, X } from 'lucide-react';
import { VILLAS } from '../data/resortData';
import './Villas.css';

gsap.registerPlugin(ScrollTrigger);

export default function Villas({ onSelectVillaForBooking }) {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeVilla, setActiveVilla] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleBookVilla = (villaName) => {
    setActiveVilla(null);
    if (onSelectVillaForBooking) onSelectVillaForBooking(villaName);
  };

  return (
    <section id="villas" ref={sectionRef} className="villas-section">
      <div className="container">
        <div className="villas-header">
          <div>
            <div className="eyebrow">03 · Private Villas</div>
            <h2 className="display-title villas-title">
              Your Private
              <br />
              Paradise.
            </h2>
          </div>

          <p className="villas-intro">
            Crafted from sustainably harvested Burmese teak, coral limestone, and floor-to-ceiling
            glass, each residence opens effortlessly onto its own stretch of Indian Ocean horizon.
          </p>
        </div>

        <div className="villas-grid">
          {VILLAS.map((villa, idx) => (
            <article
              key={villa.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="villa-card"
              data-cursor="Inspect"
            >
              <div className="villa-media">
                <span className="villa-num">{villa.number}</span>
                <span className="villa-rate">{villa.rate}</span>
                <img
                  src={villa.image}
                  alt={villa.name}
                  className="villa-img"
                />
                <div className="villa-media-overlay" />
              </div>

              <div className="villa-body">
                <div className="villa-tagline">{villa.tagline}</div>
                <h3 className="villa-name">{villa.name}</h3>
                <p className="villa-desc">{villa.description}</p>

                <div className="villa-specs">
                  <span>{villa.size}</span>
                  <span>·</span>
                  <span>{villa.guests}</span>
                  <span>·</span>
                  <span>{villa.pool}</span>
                </div>

                <div className="villa-actions">
                  <button
                    type="button"
                    className="villa-explore-btn"
                    onClick={() => setActiveVilla(villa)}
                  >
                    <span>Explore Residence</span>
                    <ArrowRight size={15} />
                  </button>

                  <button
                    type="button"
                    className="btn-luxury"
                    style={{ padding: '0.6rem 1.25rem', fontSize: '0.68rem' }}
                    onClick={() => handleBookVilla(villa.name)}
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeVilla && (
        <div
          className="villa-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeVilla.name}
          onClick={() => setActiveVilla(null)}
        >
          <div className="villa-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="villa-modal-close"
              aria-label="Close residence details"
              onClick={() => setActiveVilla(null)}
            >
              <X size={18} />
            </button>

            <div className="villa-modal-media">
              <img src={activeVilla.image} alt={activeVilla.name} />
            </div>

            <div className="villa-modal-content">
              <div className="villa-tagline">{activeVilla.tagline}</div>
              <h3 className="villa-name" style={{ fontSize: '2.3rem' }}>
                {activeVilla.name}
              </h3>
              <p className="villa-desc" style={{ marginBottom: '1rem', flex: 'initial' }}>
                {activeVilla.description}
              </p>

              <div className="villa-specs">
                <span>{activeVilla.size}</span>
                <span>·</span>
                <span>{activeVilla.guests}</span>
                <span>·</span>
                <span>{activeVilla.rate}</span>
              </div>

              <ul className="villa-highlights">
                {activeVilla.highlights.map((item) => (
                  <li key={item}>
                    <Check size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-luxury btn-luxury-solid"
                onClick={() => handleBookVilla(activeVilla.name)}
              >
                <span>Reserve {activeVilla.name}</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

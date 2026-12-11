import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TheIsland.css';

gsap.registerPlugin(ScrollTrigger);

export default function TheIsland() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const titleLinesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleLinesRef.current,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { yPercent: -10, scale: 1.08 },
        {
          yPercent: 10,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="island" ref={sectionRef} className="island-section">
      <div className="container island-grid">
        <div className="island-copy">
          <div className="eyebrow">02 · The Island</div>

          <h2 className="display-title island-title">
            {['A World', 'Of Your Own.'].map((line, i) => (
              <span className="reveal-mask" key={line}>
                <span
                  className="reveal-line"
                  ref={(el) => {
                    titleLinesRef.current[i] = el;
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h2>

          <p className="island-lead">
            Forty-two private acres of powdery coral sand, untamed coconut groves, and a protected
            sapphire lagoon—reserved for just twenty-eight residences.
          </p>

          <p className="island-body">
            At AZURE, privacy is not an amenity; it is the architecture of the island itself. Every
            pathway winds quietly through indigenous banyan and hibiscus, leading to shores where
            the only footprints are your own. Intuitive, whisper-quiet hospitality anticipates every
            desire before it is spoken, letting you live solely by the rhythm of tide and starlight.
          </p>

          <div className="island-stats">
            <div>
              <div className="island-stat-val">28</div>
              <div className="island-stat-label">Private Villas</div>
            </div>
            <div>
              <div className="island-stat-val">1.8 km</div>
              <div className="island-stat-label">Living House Reef</div>
            </div>
            <div>
              <div className="island-stat-val">4:1</div>
              <div className="island-stat-label">Host to Guest Ratio</div>
            </div>
          </div>
        </div>

        <div className="island-visual">
          <div className="island-frame">
            <img
              ref={imgRef}
              src="/images/island-panorama.jpg"
              alt="Panoramic white sand beach and turquoise lagoon at AZURE"
              className="island-img"
              loading="lazy"
            />
          </div>

          <div className="island-caption-card">
            <p>“Silence here has a texture—warm sand, salt air, and endless horizon.”</p>
            <span>Noonu Atoll Sanctuary</span>
          </div>
        </div>
      </div>
    </section>
  );
}

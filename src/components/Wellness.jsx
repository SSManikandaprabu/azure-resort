import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WELLNESS_SPACES } from '../data/resortData';
import './Wellness.css';

gsap.registerPlugin(ScrollTrigger);

export default function Wellness() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current.querySelectorAll('.wellness-img'),
        { yPercent: -8 },
        {
          yPercent: 8,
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
    <section id="wellness" ref={sectionRef} className="wellness-section">
      <div className="container wellness-grid">
        <div>
          <div className="eyebrow">06 · Wellness Sanctuary</div>
          <h2 className="display-title wellness-title">
            Reconnect
            <br />
            With Yourself.
          </h2>
          <p className="wellness-intro">
            Guided by visiting Ayurvedic masters and marine therapists, AZURE’s overwater spa and
            botanical gardens restore stillness to body, breath, and mind.
          </p>

          <div className="wellness-tabs">
            {WELLNESS_SPACES.map((space, idx) => (
              <button
                key={space.id}
                type="button"
                className={`wellness-tab ${idx === active ? 'active' : ''}`}
                onClick={() => setActive(idx)}
              >
                <div className="wellness-tab-label">{space.label}</div>
                <div className="wellness-tab-title">{space.title}</div>
                {idx === active && <p className="wellness-tab-desc">{space.description}</p>}
              </button>
            ))}
          </div>
        </div>

        <div className="wellness-visual">
          <div ref={frameRef} className="wellness-frame">
            {WELLNESS_SPACES.map((space, idx) => (
              <img
                key={space.id}
                src={space.image}
                alt={space.title}
                className={`wellness-img ${idx === active ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

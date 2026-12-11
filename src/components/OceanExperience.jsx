import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { OCEAN_CHAPTERS } from '../data/resortData';
import './OceanExperience.css';

gsap.registerPlugin(ScrollTrigger);

export default function OceanExperience() {
  const sectionRef = useRef(null);
  const pinnedRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: pinnedRef.current,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="ocean" ref={sectionRef} className="ocean-section">
      <div ref={pinnedRef} className="ocean-pinned">
        <div className="container ocean-top">
          <div>
            <div className="eyebrow">04 · The Ocean Experience</div>
            <h2 className="display-title ocean-title">
              Where the Ocean
              <br />
              Becomes Home.
            </h2>
          </div>

          <div className="ocean-progress-wrap" aria-hidden="true">
            <span className="ocean-progress-label">01</span>
            <div className="ocean-progress-bar">
              <div ref={progressRef} className="ocean-progress-fill" />
            </div>
            <span className="ocean-progress-label">05</span>
          </div>
        </div>

        <div className="ocean-track-viewport">
          <div ref={trackRef} className="ocean-track">
            {OCEAN_CHAPTERS.map((chapter) => (
              <article key={chapter.index} className="ocean-card" data-cursor="Drift">
                <div className="ocean-card-media">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    className="ocean-card-img"
                  />
                  <div className="ocean-card-gradient" />
                  <span className="ocean-card-index">{chapter.index}</span>
                  <span className="ocean-card-depth">{chapter.depth}</span>
                </div>

                <div className="ocean-card-body">
                  <div className="ocean-card-sub">{chapter.subtitle}</div>
                  <h3 className="ocean-card-title">{chapter.title}</h3>
                  <p className="ocean-card-caption">{chapter.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ ready, onNavigate }) {
  const heroRef = useRef(null);
  const imgRef = useRef(null);
  const eyebrowRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    if (!ready) return;

    const ctx = gsap.context(() => {
      // Cinematic entrance
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        imgRef.current,
        { scale: 1.18 },
        { scale: 1.04, duration: 2.4, ease: 'power2.out' }
      )
        .fromTo(
          eyebrowRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.15
        )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.12, ease: 'power4.out' },
          0.25
        )
        .fromTo(
          subRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.65
        )
        .fromTo(
          ctaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.8
        )
        .fromTo(
          metaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.85
        );

      // Scroll-driven subtle parallax & scale
      gsap.to(imgRef.current, {
        scale: 1.16,
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <>
      <section id="hero" ref={heroRef} className="hero">
        <div className="hero-media">
          <img
            ref={imgRef}
            src="/images/hero-island.jpg"
            alt="Aerial view of AZURE private island sanctuary in the Maldives"
            className="hero-img"
          />
          <div className="hero-overlay" />
          <div className="hero-shimmer" />
        </div>

        <div className="container hero-content">
          <div className="hero-inner">
            <div className="hero-left">
              <div ref={eyebrowRef} className="eyebrow hero-eyebrow">
                Noonu Atoll · Republic of Maldives
              </div>

              <h1 className="display-title hero-title">
                <span className="reveal-mask">
                  <span ref={line1Ref} className="reveal-line">
                    Beyond the
                  </span>
                </span>
                <span className="reveal-mask">
                  <span ref={line2Ref} className="reveal-line">
                    Ordinary.
                  </span>
                </span>
              </h1>

              <p ref={subRef} className="hero-sub">
                An island sanctuary where time belongs to you.
              </p>

              <div ref={ctaRef} className="hero-cta-row">
                <button
                  type="button"
                  className="btn-luxury btn-luxury-solid"
                  onClick={() => onNavigate('#island')}
                >
                  <span>Discover the Island</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="btn-luxury"
                  onClick={() => onNavigate('#villas')}
                >
                  <span>Explore Villas</span>
                </button>
              </div>
            </div>

            <div ref={metaRef} className="hero-right">
              <div className="hero-coords">
                <strong>5°43&apos;18&quot;N · 73°22&apos;41&quot;E</strong>
                Private Crescent Atoll
                <br />
                28°C Lagoon · Calm Seas
              </div>

              <div className="scroll-indicator" aria-hidden="true">
                <div className="scroll-line" />
                <span>Scroll to Explore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <button
        type="button"
        className="floating-reserve"
        onClick={() => onNavigate('#reserve')}
        aria-label="Reserve your private villa"
      >
        <span className="floating-reserve-dot" />
        <span>Reserve Sanctuary</span>
      </button>
    </>
  );
}

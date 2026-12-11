import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SignatureMoment.css';

gsap.registerPlugin(ScrollTrigger);

export default function SignatureMoment() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.18 },
        {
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

      gsap.fromTo(
        textRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="signature-section">
      <img
        ref={imgRef}
        src="/images/signature-sunset.jpg"
        alt="Golden Indian Ocean sunset at AZURE"
        className="signature-bg"
        loading="lazy"
      />
      <div className="signature-overlay" />

      <div ref={textRef} className="signature-content">
        <h2 className="signature-quote">
          Paradise Is Not a Place.
          <br />
          It&apos;s a Feeling.
        </h2>
        <div className="signature-sub">AZURE · Noonu Atoll</div>
      </div>
    </section>
  );
}

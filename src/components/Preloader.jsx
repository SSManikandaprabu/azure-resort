import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const lineRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    tl.fromTo(
      logoRef.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: 'power2.inOut' },
        '-=0.35'
      )
      .fromTo(
        subRef.current,
        { opacity: 0, y: 10 },
        { opacity: 0.85, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.5'
      )
      .to([logoRef.current, lineRef.current, subRef.current], {
        opacity: 0,
        y: -14,
        duration: 0.5,
        ease: 'power2.in',
        delay: 0.25,
      })
      .to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
        },
        '-=0.15'
      );

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader" aria-hidden="true">
      <div ref={logoRef} className="preloader-logo">
        AZURE
      </div>
      <div className="preloader-line-wrap">
        <div ref={lineRef} className="preloader-line" />
      </div>
      <div ref={subRef} className="preloader-sub">
        Maldives Private Island Sanctuary
      </div>
    </div>
  );
}

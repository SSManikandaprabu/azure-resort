import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LuxuryChrome.css';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: '#hero', label: '01 · Arrival' },
  { id: '#island', label: '02 · Island' },
  { id: '#villas', label: '03 · Villas' },
  { id: '#ocean', label: '04 · Ocean' },
  { id: '#dining', label: '05 · Dining' },
  { id: '#wellness', label: '06 · Wellness' },
  { id: '#experiences', label: '07 · Moments' },
  { id: '#reserve', label: '09 · Reserve' },
];

export default function LuxuryChrome({ onNavigate }) {
  const cursorRef = useRef(null);
  const progressRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [activeChapter, setActiveChapter] = useState('#hero');

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (e) => {
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.32,
        ease: 'power3.out',
      });

      const target = e.target.closest('[data-cursor]');
      if (target) {
        setCursorLabel(target.getAttribute('data-cursor') || 'Explore');
      } else {
        setCursorLabel('');
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (progressRef.current) {
            gsap.set(progressRef.current, { scaleX: self.progress });
          }
        },
      });

      CHAPTERS.forEach((ch) => {
        const el = document.querySelector(ch.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => setActiveChapter(ch.id),
          onEnterBack: () => setActiveChapter(ch.id),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="film-grain" aria-hidden="true" />

      <div className="scroll-progress-top" aria-hidden="true">
        <div ref={progressRef} className="scroll-progress-top-fill" />
      </div>

      <div
        ref={cursorRef}
        className={`luxury-cursor ${cursorLabel ? 'active' : ''}`}
        aria-hidden="true"
      >
        <span className="luxury-cursor-label">{cursorLabel}</span>
      </div>

      <nav className="chapter-rail" aria-label="Section Chapters">
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            className={`chapter-dot-btn ${activeChapter === ch.id ? 'active' : ''}`}
            onClick={() => onNavigate(ch.id)}
            aria-label={`Jump to ${ch.label}`}
          >
            <span className="chapter-dot-label">{ch.label}</span>
            <span className="chapter-dot-pip" />
          </button>
        ))}
      </nav>
    </>
  );
}

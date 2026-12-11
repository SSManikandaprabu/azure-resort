import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import LuxuryChrome from './components/LuxuryChrome';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TheIsland from './components/TheIsland';
import Villas from './components/Villas';
import OceanExperience from './components/OceanExperience';
import FineDining from './components/FineDining';
import Wellness from './components/Wellness';
import Experiences from './components/Experiences';
import SignatureMoment from './components/SignatureMoment';
import Reservation from './components/Reservation';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [selectedVilla, setSelectedVilla] = useState('');
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleNavigate = useCallback((target) => {
    const el = document.querySelector(target);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleSelectVillaForBooking = useCallback(
    (villaName) => {
      setSelectedVilla(villaName);
      handleNavigate('#reserve');
    },
    [handleNavigate]
  );

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <LuxuryChrome onNavigate={handleNavigate} />
      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero ready={loaded} onNavigate={handleNavigate} />
        <TheIsland />
        <Villas onSelectVillaForBooking={handleSelectVillaForBooking} />
        <OceanExperience />
        <FineDining />
        <Wellness />
        <Experiences />
        <SignatureMoment />
        <Reservation preselectedVilla={selectedVilla} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </>
  );
}

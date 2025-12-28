import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: React.ReactNode;
  locked?: boolean;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children, locked = false }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with 'heavier' inertia settings for a more premium feel
    const lenis = new Lenis({
      duration: 2.0, // Increased duration for heavier feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8, // Reduced multiplier for "weight"
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // RAF Loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Effect to handle locking/unlocking based on prop
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [locked]);

  return <>{children}</>;
};
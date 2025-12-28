import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useApp } from '../utils/store';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0); // 0: Init, 1: Text 1, 2: Text 2, 3: Exit
  const { theme } = useApp();

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#000000');
    scene.fog = new THREE.FogExp2(0x000000, 0.02);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 10; // Start further back

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- Objects: "The Tunnel of Opportunity" ---
    // Creating a starfield/tunnel effect
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const posArray = new Float32Array(starsCount * 3);
    const colorsArray = new Float32Array(starsCount * 3);

    const color1 = new THREE.Color(0x10B981); // Emerald
    const color2 = new THREE.Color(0x0EA5E9); // Blue
    const color3 = new THREE.Color(0xFFFFFF); // White

    for(let i = 0; i < starsCount * 3; i+=3) {
      posArray[i] = (Math.random() - 0.5) * 60; // x
      posArray[i+1] = (Math.random() - 0.5) * 60; // y
      posArray[i+2] = (Math.random() - 0.5) * 100; // z (depth)

      const mixedColor = Math.random() > 0.6 ? color1 : Math.random() > 0.3 ? color2 : color3;
      colorsArray[i] = mixedColor.r;
      colorsArray[i+1] = mixedColor.g;
      colorsArray[i+2] = mixedColor.b;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const starField = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starField);

    // --- Animation Loop ---
    let animationId: number;
    let speed = 0.05;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Cinematic camera movement (dolly in)
      if (camera.position.z > 2) {
          camera.position.z -= speed * 0.5;
      }
      
      // Rotate field for dynamism
      starField.rotation.z += 0.0005;

      // Pulse effect based on phase
      if (phase === 2) {
        speed = 0.2; // Speed up
        starField.rotation.z += 0.002;
      }

      renderer.render(scene, camera);
    };

    animate();

    // --- Resize Handler ---
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- Timeline Logic ---
    
    // Phase 0 -> 1: "Orchestrating..." (Start immediately)
    setTimeout(() => setPhase(1), 500);

    // Phase 1 -> 2: "DANANTARA" (At 2.5s)
    setTimeout(() => setPhase(2), 2500);

    // Phase 2 -> 3: Exit (At 4.5s)
    const exitTimer = setTimeout(() => {
      setPhase(3);
      // Actual cleanup trigger after animation completes
      setTimeout(onFinish, 1100); // 1.1s matches slide-up animation
    }, 4500);

    // --- Cleanup ---
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      clearTimeout(exitTimer);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      starsGeometry.dispose();
      starsMaterial.dispose();
      renderer.dispose();
    };
  }, [onFinish]); // Depend on onFinish for stable callback

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden
        ${phase === 3 ? 'animate-slide-up-reveal pointer-events-none' : ''}
      `}
    >
      {/* 3D Container */}
      <div ref={containerRef} className="absolute inset-0 z-0" />
      
      {/* Cinematic Text Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 w-full">
        
        {/* Phase 1 Text: Intro */}
        <div className={`transition-all duration-1000 absolute ${phase === 1 ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-4 blur-sm'}`}>
            <p className="text-brand-primary/80 font-display tracking-[0.2em] text-sm md:text-base uppercase mb-2">
                Indonesia's Sovereign Wealth Fund
            </p>
            <h2 className="text-white text-2xl md:text-4xl font-serif italic tracking-wide">
                "Orchestrating the Future"
            </h2>
        </div>

        {/* Phase 2 Text: Brand Reveal */}
        <div className={`transition-all duration-1000 transform ${phase === 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90 delay-100'}`}>
            <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)] animate-pulse">
                     <span className="text-white font-bold font-display text-3xl md:text-4xl leading-none mt-1">D</span>
                </div>
            </div>
            <h1 className="text-5xl md:text-8xl font-bold font-display text-white tracking-tighter drop-shadow-2xl">
                DANANTARA
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent mx-auto mt-6 rounded-full"></div>
            <p className="text-slate-400 mt-4 font-display tracking-[0.3em] uppercase text-xs md:text-sm">
                Daya Anagata Nusantara
            </p>
        </div>

      </div>
    </div>
  );
};
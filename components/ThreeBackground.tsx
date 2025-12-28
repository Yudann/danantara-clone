import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useApp } from '../utils/store';

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useApp();

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 20;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- Objects ---

    // 1. Wireframe Globe (Icosahedron)
    const geometry = new THREE.IcosahedronGeometry(10, 2);
    const material = new THREE.MeshBasicMaterial({ 
        color: theme === 'dark' ? 0x10B981 : 0x0EA5E9, // Emerald in Dark, Blue in Light
        wireframe: true,
        transparent: true,
        opacity: theme === 'dark' ? 0.15 : 0.1
    });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    // 2. Inner Core (Solid smaller sphere)
    const coreGeometry = new THREE.IcosahedronGeometry(6, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
        color: theme === 'dark' ? 0x0EA5E9 : 0x10B981,
        wireframe: true,
        transparent: true,
        opacity: 0.05
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    // 3. Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        // Spread particles wide
        posArray[i] = (Math.random() - 0.5) * 60;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.08,
        color: theme === 'dark' ? 0xFFFFFF : 0x000000,
        transparent: true,
        opacity: 0.4
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // --- Interaction ---
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    };

    document.addEventListener('mousemove', handleMouseMove);

    // --- Animation ---
    let animationId: number;
    const animate = () => {
        animationId = requestAnimationFrame(animate);

        // Constant Rotation
        globe.rotation.y += 0.001;
        globe.rotation.x += 0.0005;
        
        core.rotation.y -= 0.002; // Counter rotate
        core.rotation.x -= 0.001;

        particlesMesh.rotation.y += 0.0002;

        // Interactive Rotation (Parallax)
        const targetRotationX = mouseY * 0.5;
        const targetRotationY = mouseX * 0.5;

        globe.rotation.y += 0.05 * (targetRotationY - globe.rotation.y);
        globe.rotation.x += 0.05 * (targetRotationX - globe.rotation.x);

        scene.rotation.y = mouseX * 0.2;
        scene.rotation.x = mouseY * 0.2;

        renderer.render(scene, camera);
    };

    animate();

    // --- Resize Handler ---
    const handleResize = () => {
        if (!containerRef.current) return;
        camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // --- Cleanup ---
    return () => {
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('mousemove', handleMouseMove);
        cancelAnimationFrame(animationId);
        
        if (containerRef.current && renderer.domElement) {
            containerRef.current.removeChild(renderer.domElement);
        }
        
        geometry.dispose();
        material.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        renderer.dispose();
    };
  }, [theme]); 

  return (
    <div 
        ref={containerRef} 
        className="absolute inset-0 z-0 pointer-events-none fade-in duration-1000"
    />
  );
};
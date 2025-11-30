'use client';

import { useState, useEffect } from 'react';

// Define the colors for the particles
const PARTICLE_COLORS = ['#FFC700', '#FF0000', '#2E3192', '#41A85F', '#ED1E79', '#00ADEF', '#F7941D', '#8DC63F'];

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export function CustomCursor() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Check for touch screen to disable custom cursor on mobile
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        document.body.classList.add('mobile');
        return;
    }

    const addParticle = (x: number, y: number) => {
      const size = Math.random() * 15 + 5;
      const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
      const newParticle: Particle = {
        id: Date.now() + Math.random(),
        x,
        y,
        size,
        color,
      };

      setParticles((prev) => {
        const newParticles = [...prev, newParticle].slice(-50); // Limit to 50 particles
        return newParticles;
      });

      // Remove the particle after the animation is done
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 1000); // Should match the animation duration
    };

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      setCursorPosition({ x: clientX, y: clientY });
      addParticle(clientX, clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isClient]);

  if (!isClient) {
    return null;
  }
  
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* The actual particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            transform: `translate(-50%, -50%)`,
          }}
        />
      ))}
      
      {/* The custom cursor SVG */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute"
        style={{
          left: `${cursorPosition.x}px`,
          top: `${cursorPosition.y}px`,
          transform: 'translate(-4px, -4px)',
        }}
      >
        <path
          d="M6.34315 20.6569L12 15L17.6569 20.6569L15 12L20.6569 6.34315L12 9L6.34315 3.34315L9 12L3.34315 17.6569L6.34315 20.6569Z"
          fill="#A855F7"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
            d="M5.5 21.5L12 15L18.5 21.5L15 12L21.5 5.5L12 9L5.5 2.5L9 12L2.5 18.5L5.5 21.5Z"
            stroke="purple"
            strokeWidth="2"
            strokeLinejoin="round"
        />
        <path
            d="M5.5 21.5L12 15L18.5 21.5L15 12L21.5 5.5L12 9L5.5 2.5L9 12L2.5 18.5L5.5 21.5Z"
            fill="white"
        />
      </svg>
    </div>
  );
}


'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export function Preloader() {
  const [bubbles, setBubbles] = useState<JSX.Element[]>([]);

  useEffect(() => {
    // This effect runs only on the client-side
    const generateBubbles = () => {
      const pieces = [];
      for (let i = 0; i < 50; i++) {
          const size = Math.floor(Math.random() * 20) + 10;
          const top = `${Math.random() * 100}%`;
          const left = `${Math.random() * 100}%`;
          const animationDuration = `${Math.random() * 8 + 5}s`;
          const animationDelay = `${Math.random() * 5}s`;

          pieces.push(
              <div
                  key={i}
                  className="absolute bg-primary/30 rounded-full animate-float-up"
                  style={{ 
                    width: `${size}px`, 
                    height: `${size}px`, 
                    top, 
                    left, 
                    animationDuration, 
                    animationDelay,
                    animationIterationCount: 'infinite'
                  }}
              />
          );
      }
      return pieces;
    };
    
    setBubbles(generateBubbles());
  }, []);
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-1000 animate-fade-out overflow-hidden" style={{animationDelay: '2.5s', animationFillMode: 'forwards'}}>
      <div className="absolute inset-0 w-full h-full">
        {bubbles}
      </div>
      <div className="text-center animate-fade-in-down z-10" data-aos="zoom-in">
        
        <h1 className="text-5xl md:text-7xl font-bold font-headline text-foreground">
          Abhayam Polymers
        </h1>
        <p className="text-muted-foreground mt-4">Loading your experience...</p>
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CrazyParticleSystem = ({ 
  particleCount = 100, 
  colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981'],
  size = { min: 2, max: 8 },
  speed = { min: 0.5, max: 2 },
  className = ""
}) => {
  const containerRef = useRef(null);
  const particlesRef = useRef([]);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate particles
    const newParticles = [];
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * (size.max - size.min) + size.min,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * (speed.max - speed.min) + speed.min,
        direction: Math.random() * Math.PI * 2,
        life: Math.random(),
        maxLife: 1,
        rotation: Math.random() * 360,
        scale: Math.random() * 0.5 + 0.5
      });
    }
    setParticles(newParticles);
  }, [particleCount, colors, size, speed]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      particlesRef.current.forEach((particle, index) => {
        if (particle) {
          const particleData = particles[index];
          if (!particleData) return;

          // Simple initial animation
          gsap.fromTo(particle, 
            {
              scale: 0,
              opacity: 0
            },
            {
              scale: particleData.scale,
              opacity: 0.3,
              duration: 0.8,
              delay: index * 0.02,
              ease: "power2.out"
            }
          );

          // Simple floating animation
          gsap.to(particle, {
            x: `+=${Math.random() * 60 - 30}`,
            y: `+=${Math.random() * 60 - 30}`,
            duration: particleData.speed * 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [particles, colors, speed]);

  return (
    <div 
      ref={containerRef} 
      className={`absolute inset-0 pointer-events-none ${className}`}
    >
      {particles.map((particle, index) => (
        <div
          key={particle.id}
          ref={el => particlesRef.current[index] = el}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}40`,
            transform: `rotate(${particle.rotation}deg) scale(${particle.scale})`
          }}
        />
      ))}
    </div>
  );
};

export default CrazyParticleSystem;

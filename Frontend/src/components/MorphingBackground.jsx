import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const MorphingBackground = ({ 
  shapes = 6,
  colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4'],
  className = ""
}) => {
  const containerRef = useRef(null);
  const shapesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      shapesRef.current.forEach((shape, index) => {
        if (shape) {
          // Simple initial setup
          gsap.set(shape, {
            scale: 0,
            opacity: 0.1
          });

          // Simple entrance animation
          gsap.to(shape, {
            scale: 1,
            opacity: 0.2,
            duration: 1.5,
            delay: index * 0.3,
            ease: "power2.out"
          });

          // Simple floating animation
          gsap.to(shape, {
            x: "random(-30, 30)",
            y: "random(-30, 30)",
            duration: 10 + index * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }
      });

      // Simple coordinated breathing effect
      gsap.to(shapesRef.current, {
        scale: 1.1,
        duration: 6,
        stagger: 0.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, [colors]);

  return (
    <div 
      ref={containerRef} 
      className={`absolute inset-0 overflow-hidden ${className}`}
    >
      {Array.from({ length: shapes }).map((_, index) => (
        <div
          key={index}
          ref={el => shapesRef.current[index] = el}
          className="absolute rounded-lg"
          style={{
            width: `${Math.random() * 200 + 100}px`,
            height: `${Math.random() * 200 + 100}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            backgroundColor: colors[index % colors.length],
            filter: 'blur(40px)',
            opacity: 0.3
          }}
        />
      ))}
    </div>
  );
};

export default MorphingBackground;

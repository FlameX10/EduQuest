import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(TextPlugin);

const AnimatedText = ({ 
  text, 
  type = "reveal", // reveal, typewriter, wave, bounce, spiral
  duration = 1,
  delay = 0,
  className = "",
  style = {}
}) => {
  const textRef = useRef(null);
  const charsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!textRef.current) return;

      const chars = textRef.current.querySelectorAll('.char');
      charsRef.current = Array.from(chars);

      // Set initial state based on animation type
      switch (type) {
        case 'reveal':
          gsap.set(chars, { 
            y: 100, 
            opacity: 0, 
            rotationX: 90,
            transformOrigin: 'center bottom'
          });
          break;
        case 'typewriter':
          gsap.set(chars, { opacity: 0 });
          break;
        case 'wave':
          gsap.set(chars, { 
            y: 50, 
            opacity: 0, 
            rotation: 10,
            scale: 0.5
          });
          break;
        case 'bounce':
          gsap.set(chars, { 
            y: -100, 
            opacity: 0, 
            scale: 0
          });
          break;
        case 'spiral':
          gsap.set(chars, { 
            y: 100, 
            opacity: 0, 
            rotation: 180,
            scale: 0
          });
          break;
        default:
          gsap.set(chars, { opacity: 0 });
      }

      // Create animation based on type
      const tl = gsap.timeline({ delay });

      switch (type) {
        case 'reveal':
          tl.to(chars, {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: duration,
            stagger: 0.05,
            ease: "back.out(1.7)"
          });
          break;

        case 'typewriter':
          tl.to(chars, {
            opacity: 1,
            duration: 0.1,
            stagger: 0.05,
            ease: "none"
          });
          break;

        case 'wave':
          tl.to(chars, {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: duration,
            stagger: 0.1,
            ease: "elastic.out(1, 0.3)"
          });
          break;

        case 'bounce':
          tl.to(chars, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: duration,
            stagger: 0.1,
            ease: "bounce.out"
          });
          break;

        case 'spiral':
          tl.to(chars, {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: duration,
            stagger: 0.05,
            ease: "power3.out"
          });
          break;

        default:
          tl.to(chars, {
            opacity: 1,
            duration: duration,
            stagger: 0.05
          });
      }

      // Add continuous floating animation
      gsap.to(chars, {
        y: "random(-5, 5)",
        duration: "random(2, 4)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: "random(0, 1)"
      });

    }, textRef);

    return () => ctx.revert();
  }, [text, type, duration, delay]);

  // Split text into characters
  const splitText = (text) => {
    return text.split('').map((char, index) => (
      <span 
        key={index} 
        className="char inline-block"
        style={{ 
          display: 'inline-block',
          transformStyle: 'preserve-3d'
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <div 
      ref={textRef}
      className={className}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
        ...style
      }}
    >
      {splitText(text)}
    </div>
  );
};

export default AnimatedText;

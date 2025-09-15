import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Crazy3DEffects = ({ 
  children, 
  effect = "morph", // morph, tilt, wave, spiral, flip, bounce
  intensity = 1,
  className = ""
}) => {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      const elements = elementsRef.current;
      
      elements.forEach((element, index) => {
        if (!element) return;

        // Set initial 3D properties
        gsap.set(element, {
          transformStyle: 'preserve-3d',
          perspective: '1000px'
        });

        // Create effect based on type
        switch (effect) {
          case 'morph':
            gsap.to(element, {
              borderRadius: "50%",
              scale: 1.1,
              rotation: 360,
              duration: 4 + index * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
            });
            break;

          case 'tilt':
            gsap.to(element, {
              rotationX: 15 * intensity,
              rotationY: 15 * intensity,
              z: 50 * intensity,
              duration: 2 + index * 0.3,
              repeat: -1,
              yoyo: true,
              ease: "power2.inOut"
            });
            break;

          case 'wave':
            gsap.to(element, {
              y: 20 * intensity * Math.sin(index * 0.5),
              rotation: 10 * intensity * Math.sin(index * 0.3),
              duration: 3 + index * 0.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
            });
            break;

          case 'spiral':
            gsap.to(element, {
              rotation: 360,
              scale: 1.2,
              x: 50 * intensity * Math.cos(index * 0.5),
              y: 50 * intensity * Math.sin(index * 0.5),
              duration: 5 + index * 0.4,
              repeat: -1,
              yoyo: true,
              ease: "power2.inOut"
            });
            break;

          case 'flip':
            gsap.to(element, {
              rotationY: 180,
              scale: 0.9,
              duration: 2 + index * 0.2,
              repeat: -1,
              yoyo: true,
              ease: "power2.inOut"
            });
            break;

          case 'bounce':
            gsap.to(element, {
              y: -30 * intensity,
              scale: 1.1,
              duration: 1 + index * 0.1,
              repeat: -1,
              yoyo: true,
              ease: "bounce.out"
            });
            break;

          default:
            gsap.to(element, {
              y: "random(-20, 20)",
              rotation: "random(-10, 10)",
              duration: "random(2, 4)",
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
            });
        }

        // Add scroll-triggered effects
        ScrollTrigger.create({
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          onEnter: () => {
            gsap.to(element, {
              scale: 1.2,
              duration: 0.5,
              ease: "back.out(1.7)"
            });
          },
          onLeave: () => {
            gsap.to(element, {
              scale: 1,
              duration: 0.5,
              ease: "power2.out"
            });
          },
          onEnterBack: () => {
            gsap.to(element, {
              scale: 1.2,
              duration: 0.5,
              ease: "back.out(1.7)"
            });
          },
          onLeaveBack: () => {
            gsap.to(element, {
              scale: 1,
              duration: 0.5,
              ease: "power2.out"
            });
          }
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, [effect, intensity]);

  return (
    <div 
      ref={containerRef} 
      className={`relative ${className}`}
      style={{ perspective: '1000px' }}
    >
      {React.Children.map(children, (child, index) => (
        <div
          key={index}
          ref={el => elementsRef.current[index] = el}
          className="inline-block"
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default Crazy3DEffects;

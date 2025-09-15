import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollReveal = ({ 
  children, 
  animation = "fadeUp", // fadeUp, fadeDown, fadeLeft, fadeRight, scale, rotate, slideUp, slideDown
  delay = 0,
  duration = 1,
  stagger = 0.1,
  className = "",
  trigger = null
}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!elementRef.current) return;

      const triggerElement = trigger || elementRef.current;
      const elements = elementRef.current.children.length > 0 
        ? elementRef.current.children 
        : [elementRef.current];

      // Set initial state based on animation type
      const setInitialState = (el) => {
        switch (animation) {
          case 'fadeUp':
            gsap.set(el, { y: 100, opacity: 0 });
            break;
          case 'fadeDown':
            gsap.set(el, { y: -100, opacity: 0 });
            break;
          case 'fadeLeft':
            gsap.set(el, { x: 100, opacity: 0 });
            break;
          case 'fadeRight':
            gsap.set(el, { x: -100, opacity: 0 });
            break;
          case 'scale':
            gsap.set(el, { scale: 0, opacity: 0 });
            break;
          case 'rotate':
            gsap.set(el, { rotation: 180, opacity: 0, scale: 0.5 });
            break;
          case 'slideUp':
            gsap.set(el, { y: '100%', opacity: 0 });
            break;
          case 'slideDown':
            gsap.set(el, { y: '-100%', opacity: 0 });
            break;
          default:
            gsap.set(el, { opacity: 0 });
        }
      };

      // Apply initial state to all elements
      elements.forEach(setInitialState);

      // Create animation based on type
      const createAnimation = (el) => {
        switch (animation) {
          case 'fadeUp':
            return gsap.to(el, {
              y: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          case 'fadeDown':
            return gsap.to(el, {
              y: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          case 'fadeLeft':
            return gsap.to(el, {
              x: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          case 'fadeRight':
            return gsap.to(el, {
              x: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          case 'scale':
            return gsap.to(el, {
              scale: 1,
              opacity: 1,
              duration,
              ease: "back.out(1.7)"
            });
          case 'rotate':
            return gsap.to(el, {
              rotation: 0,
              opacity: 1,
              scale: 1,
              duration,
              ease: "power3.out"
            });
          case 'slideUp':
            return gsap.to(el, {
              y: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          case 'slideDown':
            return gsap.to(el, {
              y: 0,
              opacity: 1,
              duration,
              ease: "power3.out"
            });
          default:
            return gsap.to(el, {
              opacity: 1,
              duration,
              ease: "power3.out"
            });
        }
      };

      // Apply scroll trigger animation
      elements.forEach((el, index) => {
        const anim = createAnimation(el);
        
        ScrollTrigger.create({
          trigger: triggerElement,
          start: "top 80%",
          end: "bottom 20%",
          animation: anim,
          delay: delay + (index * stagger),
          toggleActions: "play none none reverse"
        });
      });

      // Add continuous floating animation for some elements
      if (animation === 'scale' || animation === 'rotate') {
        elements.forEach((el) => {
          gsap.to(el, {
            y: "random(-10, 10)",
            duration: "random(3, 6)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        });
      }

    }, elementRef);

    return () => ctx.revert();
  }, [animation, delay, duration, stagger, trigger]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
};

export default ScrollReveal;

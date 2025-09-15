import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const InteractiveCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, [data-cursor="pointer"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!cursorRef.current || !followerRef.current) return;

      // Main cursor animation
      gsap.to(cursorRef.current, {
        x: mousePosition.x,
        y: mousePosition.y,
        duration: 0.1,
        ease: "power2.out"
      });

      // Follower cursor animation
      gsap.to(followerRef.current, {
        x: mousePosition.x,
        y: mousePosition.y,
        duration: 0.3,
        ease: "power2.out"
      });

      // Hover effects
      if (isHovering) {
        gsap.to(cursorRef.current, {
          scale: 2,
          backgroundColor: 'rgba(99, 102, 241, 0.8)',
          duration: 0.3,
          ease: "power2.out"
        });
        gsap.to(followerRef.current, {
          scale: 0.5,
          opacity: 0.5,
          duration: 0.3,
          ease: "power2.out"
        });
      } else {
        gsap.to(cursorRef.current, {
          scale: 1,
          backgroundColor: 'rgba(99, 102, 241, 0.3)',
          duration: 0.3,
          ease: "power2.out"
        });
        gsap.to(followerRef.current, {
          scale: 1,
          opacity: 0.3,
          duration: 0.3,
          ease: "power2.out"
        });
      }

      // Continuous floating animation
      gsap.to(cursorRef.current, {
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: "none"
      });

      gsap.to(followerRef.current, {
        rotation: -360,
        duration: 6,
        repeat: -1,
        ease: "none"
      });

    }, cursorRef);

    return () => ctx.revert();
  }, [mousePosition, isHovering]);

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="fixed w-6 h-6 bg-primary/30 rounded-full pointer-events-none z-50 mix-blend-difference"
        style={{
          left: -12,
          top: -12,
          transform: 'translate(-50%, -50%)'
        }}
      />
      
      {/* Follower cursor */}
      <div
        ref={followerRef}
        className="fixed w-12 h-12 border-2 border-primary/50 rounded-full pointer-events-none z-40"
        style={{
          left: -24,
          top: -24,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  );
};

export default InteractiveCursor;
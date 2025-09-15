import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AnimatedSlideContainer = ({ children, className = "" }) => {
  const containerRef = useRef(null);
  const slidesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slides = slidesRef.current;
      
      if (slides.length === 0) return;

      // Set initial state
      gsap.set(slides, { 
        y: '50px',
        opacity: 0
      });

      // Create simple slide animations
      slides.forEach((slide, index) => {
        if (slide) {
          // Simple slide animation
          gsap.fromTo(slide, 
            {
              y: '50px',
              opacity: 0
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: slide,
                start: "top 80%",
                end: "bottom 20%",
                scrub: 1
              }
            }
          );

          // Simple content animation
          const content = slide.querySelector('.slide-content');
          if (content) {
            gsap.fromTo(content,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: slide,
                  start: "top 85%",
                  end: "bottom 15%",
                  scrub: 1
                }
              }
            );
          }
        }
      });

      // Simple master timeline
      const masterTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1
        }
      });

      // Add each slide to the master timeline
      slides.forEach((slide, index) => {
        if (slide) {
          masterTimeline.to(slide, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
          }, index * 0.1);
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {React.Children.map(children, (child, index) => (
        <div
          key={index}
          ref={el => slidesRef.current[index] = el}
          className="h-screen w-full flex items-center justify-center relative overflow-hidden"
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default AnimatedSlideContainer;

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function DynamicBackground() {
  const backgroundRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const background = backgroundRef.current;
    if (!background) return;

    // Create floating particles
    const createParticles = () => {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (8 + Math.random() * 4) + 's';
        background.appendChild(particle);
        particlesRef.current.push(particle);
      }
    };

    // Create floating math symbols
    const createMathSymbols = () => {
      const symbols = ['π', '√', '∑', '∞', 'α', 'β', 'γ', 'δ', 'ε', 'θ'];
      
      symbols.forEach((symbol, index) => {
        const element = document.createElement('div');
        element.textContent = symbol;
        element.className = 'absolute text-4xl text-white/20 font-bold pointer-events-none';
        element.style.left = Math.random() * 100 + '%';
        element.style.top = Math.random() * 100 + '%';
        element.style.animationDelay = Math.random() * 5 + 's';
        
        // Add floating animation
        gsap.to(element, {
          y: 'random(-50, 50)',
          x: 'random(-30, 30)',
          rotation: 'random(-180, 180)',
          duration: 'random(8, 12)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
        
        background.appendChild(element);
      });
    };

    // Create DNA helix
    const createDNAHelix = () => {
      const helix = document.createElement('div');
      helix.className = 'absolute top-20 right-20 w-16 h-16 opacity-20';
      helix.innerHTML = `
        <div class="w-full h-full border-4 border-cyan-400 rounded-full relative">
          <div class="absolute inset-2 border-2 border-cyan-300 rounded-full"></div>
          <div class="absolute inset-4 border border-cyan-200 rounded-full"></div>
        </div>
      `;
      
      gsap.to(helix, {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      });
      
      background.appendChild(helix);
    };

    // Create molecule structures
    const createMolecules = () => {
      for (let i = 0; i < 6; i++) {
        const molecule = document.createElement('div');
        molecule.className = 'absolute w-8 h-8 border-2 border-green-400 rounded-full flex items-center justify-center';
        molecule.style.left = (10 + i * 15) + '%';
        molecule.style.top = (60 + i * 5) + '%';
        
        const center = document.createElement('div');
        center.className = 'w-2 h-2 bg-green-400 rounded-full';
        molecule.appendChild(center);
        
        gsap.to(molecule, {
          y: 'random(-30, 30)',
          rotation: 'random(-180, 180)',
          duration: 'random(6, 10)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
        
        background.appendChild(molecule);
      }
    };

    // Initialize elements
    createParticles();
    createMathSymbols();
    createDNAHelix();
    createMolecules();

    // Simple parallax effect without ScrollTrigger
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * 0.5;
      background.style.transform = `translateY(${parallax}px)`;
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      particlesRef.current.forEach(particle => {
        if (particle && particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]"
      style={{
        background: 'linear-gradient(-45deg, #58CC02, #1CB0F6, #FF9600, #FFD43B)',
        backgroundSize: '400% 400%',
        animation: 'gradient-shift 15s ease infinite'
      }}
    />
  );
}

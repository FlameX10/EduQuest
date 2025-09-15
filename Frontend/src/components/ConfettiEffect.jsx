import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ConfettiEffect({ trigger, onComplete }) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (trigger) {
      setIsActive(true);
      setTimeout(() => {
        setIsActive(false);
        onComplete && onComplete();
      }, 3000);
    }
  }, [trigger, onComplete]);

  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    color: ['#58CC02', '#1CB0F6', '#FF9600', '#FFD43B'][Math.floor(Math.random() * 4)],
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2
  }));

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ 
            y: -100, 
            x: 0, 
            rotate: 0,
            opacity: 1 
          }}
          animate={{ 
            y: window.innerHeight + 100, 
            x: Math.random() * 200 - 100, 
            rotate: 720,
            opacity: 0 
          }}
          transition={{ 
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeOut'
          }}
          className="absolute w-4 h-4 rounded-full"
          style={{ 
            backgroundColor: piece.color,
            left: `${piece.left}%`,
            top: '-100px'
          }}
        />
      ))}
      
      {/* Celebration Text */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-white text-center"
        style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
      >
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          🎉 Excellent! 🎉
        </motion.div>
      </motion.div>
    </div>
  );
}

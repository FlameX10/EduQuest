import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementCelebration = ({ achievement, isVisible, onClose, onShare }) => {
  const [confettiPieces, setConfettiPieces] = useState([]);
  const [showXPAnimation, setShowXPAnimation] = useState(false);

  const achievementData = {
    id: 1,
    title: "Algebra Master",
    description: "Completed 5 consecutive problems without mistakes!",
    icon: "Trophy",
    xpReward: 150,
    badgeColor: "from-achievement to-warning",
    rarity: "rare",
    category: "Problem Solving"
  };

  useEffect(() => {
    if (isVisible) {
      // Generate confetti pieces
      const pieces = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -10,
        rotation: Math.random() * 360,
        color: ['#58CC02', '#1CB0F6', '#FF9600', '#FFD43B'][Math.floor(Math.random() * 4)],
        size: Math.random() * 8 + 4
      }));
      setConfettiPieces(pieces);

      // Show XP animation after a delay
      setTimeout(() => setShowXPAnimation(true), 1000);
    }
  }, [isVisible]);

  const confettiVariants = {
    initial: { y: -10, opacity: 1, rotate: 0 },
    animate: (i) => ({
      y: window.innerHeight + 100,
      opacity: 0,
      rotate: 360 * 3,
      transition: {
        duration: 3 + Math.random() * 2,
        delay: i * 0.02,
        ease: "easeOut"
      }
    })
  };

  const xpVariants = {
    initial: { scale: 0, y: 0 },
    animate: { 
      scale: [0, 1.5, 1],
      y: [-50, -100, -150],
      transition: { duration: 2, ease: "easeOut" }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Confetti */}
          {confettiPieces.map((piece) => (
            <motion.div
              key={piece.id}
              custom={piece.id}
              variants={confettiVariants}
              initial="initial"
              animate="animate"
              className="absolute pointer-events-none"
              style={{
                left: `${piece.x}%`,
                backgroundColor: piece.color,
                width: piece.size,
                height: piece.size,
                borderRadius: '2px'
              }}
            />
          ))}

          {/* Achievement Modal */}
          <motion.div
            initial={{ scale: 0, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 10 }}
            transition={{ type: "spring", damping: 15, stiffness: 300 }}
            className="bg-surface border border-border rounded-gaming p-8 max-w-md w-full mx-4 shadow-elevated relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-gaming"></div>

            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Achievement Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", damping: 10 }}
                className="mx-auto mb-6"
              >
                <div className={`w-24 h-24 bg-gradient-to-br ${achievementData.badgeColor} rounded-full flex items-center justify-center shadow-elevated relative`}>
                  <Icon name={achievementData.icon} size={40} color="white" />
                  
                  {/* Sparkle Effects */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full"
                        style={{
                          top: '10%',
                          left: '50%',
                          transformOrigin: '0 40px',
                          transform: `rotate(${angle}deg) translateX(-50%)`
                        }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </motion.div>
                </div>
              </motion.div>

              {/* Achievement Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-accent font-medium rounded-full ${
                    achievementData.rarity === 'rare' ? 'bg-warning/20 text-warning' : 'bg-primary/20 text-primary'
                  }`}>
                    {achievementData.rarity.toUpperCase()}
                  </span>
                  <span className="text-xs text-text-muted">{achievementData.category}</span>
                </div>
                
                <h2 className="text-2xl font-poppins font-bold text-text-primary mb-2">
                  {achievementData.title}
                </h2>
                
                <p className="text-text-secondary mb-6">
                  {achievementData.description}
                </p>
              </motion.div>

              {/* XP Reward Animation */}
              <AnimatePresence>
                {showXPAnimation && (
                  <motion.div
                    variants={xpVariants}
                    initial="initial"
                    animate="animate"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  >
                    <div className="flex items-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-elevated">
                      <Icon name="Star" size={20} />
                      <span className="font-accent font-bold">+{achievementData.xpReward} XP</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex items-center justify-center space-x-3"
              >
                <Button
                  variant="outline"
                  iconName="Share2"
                  onClick={onShare}
                >
                  Share
                </Button>
                
                <Button
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={onClose}
                >
                  Continue Learning
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-6 pt-6 border-t border-border"
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-lg font-accent font-bold text-primary">12</div>
                    <div className="text-xs text-text-muted">Total Badges</div>
                  </div>
                  <div>
                    <div className="text-lg font-accent font-bold text-secondary">2,450</div>
                    <div className="text-xs text-text-muted">Total XP</div>
                  </div>
                  <div>
                    <div className="text-lg font-accent font-bold text-achievement">7</div>
                    <div className="text-xs text-text-muted">Day Streak</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 bg-muted hover:bg-border rounded-full flex items-center justify-center transition-colors duration-200"
            >
              <Icon name="X" size={16} color="var(--color-text-muted)" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AchievementCelebration;
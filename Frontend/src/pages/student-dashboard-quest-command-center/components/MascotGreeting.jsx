import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MascotGreeting = ({ studentName, streakCount }) => {
  const [mascotMood, setMascotMood] = useState('happy');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date()?.getHours();
    if (hour < 12) {
      setGreeting('Good morning');
    } else if (hour < 17) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }

    // Set mascot mood based on streak
    if (streakCount >= 7) {
      setMascotMood('excited');
    } else if (streakCount >= 3) {
      setMascotMood('happy');
    } else {
      setMascotMood('encouraging');
    }
  }, [streakCount]);

  const getMascotMessage = () => {
    if (streakCount >= 7) {
      return "You're on fire! Keep that streak burning! 🔥";
    } else if (streakCount >= 3) {
      return "Great job maintaining your streak! 🌟";
    } else if (streakCount === 0) {
      return "Ready to start a new learning adventure? 🚀";
    } else {
      return "Let's keep building that streak! 💪";
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center space-x-4">
        {/* Animated Mascot */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-soft">
            <Icon name="Zap" size={32} color="white" strokeWidth={2.5} />
          </div>
          
          {/* Mood indicator */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-1 -right-1 w-6 h-6 bg-achievement rounded-full flex items-center justify-center"
          >
            <Icon name="Heart" size={12} color="var(--color-achievement-foreground)" />
          </motion.div>
        </motion.div>

        {/* Greeting Content */}
        <div className="flex-1">
          <motion.h2
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-xl font-poppins font-bold text-text-primary"
          >
            {greeting}, {studentName}! 👋
          </motion.h2>
          
          <motion.p
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-text-secondary mt-1"
          >
            {getMascotMessage()}
          </motion.p>
        </div>

        {/* Streak Display */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex items-center space-x-2 bg-achievement/20 px-4 py-2 rounded-full"
        >
          <motion.div
            animate={{ 
              scale: streakCount > 0 ? [1, 1.2, 1] : 1,
              rotate: streakCount > 0 ? [0, 10, -10, 0] : 0
            }}
            transition={{ duration: 1, repeat: streakCount > 0 ? Infinity : 0, repeatDelay: 2 }}
          >
            <Icon name="Flame" size={20} color="var(--color-achievement)" />
          </motion.div>
          <span className="font-accent font-bold text-achievement-foreground">
            {streakCount} Day{streakCount !== 1 ? 's' : ''}
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default MascotGreeting;
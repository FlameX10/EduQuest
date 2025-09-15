import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MascotCompanion = ({ currentPhase, studentProgress, onHintRequest, onEncouragement }) => {
  const [mascotState, setMascotState] = useState('idle');
  const [currentMessage, setCurrentMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);

  const mascotMessages = {
    welcome: "Hey there, Alex! Ready for an awesome learning adventure? I'm here to help you every step of the way! 🌟",
    encouragement: [
      "You're doing amazing! Keep up the great work! 💪",
      "I believe in you! You\'ve got this! ⭐",
      "Every expert was once a beginner. You\'re learning so fast! 🚀",
      "Mistakes are just learning opportunities in disguise! 🎯"
    ],
    hint: [
      "Here\'s a little hint to help you out! Think about what we learned earlier... 💡",
      "Let me give you a clue! Remember the pattern we saw before? 🔍",
      "Don't worry, I'm here to help! Try breaking this down into smaller steps... 🧩"
    ],
    celebration: [
      "Fantastic work! You nailed it! 🎉",
      "Incredible! You\'re on fire today! 🔥",
      "Outstanding! That was brilliant thinking! ✨",
      "Wow! You solved that like a true champion! 🏆"
    ],
    struggle: [
      "It\'s okay to find this challenging - that means you\'re growing! 🌱",
      "Take your time. Learning isn\'t a race! 🐢",
      "Remember, every mistake teaches us something new! 📚"
    ]
  };

  useEffect(() => {
    if (currentPhase === 'welcome') {
      showMascotMessage('welcome');
    } else if (studentProgress?.recentMistakes > 2) {
      setMascotState('concerned');
      showMascotMessage('struggle');
    } else if (studentProgress?.correctStreak > 3) {
      setMascotState('excited');
      showMascotMessage('celebration');
    }
  }, [currentPhase, studentProgress]);

  const showMascotMessage = (type) => {
    let message = '';
    if (type === 'welcome') {
      message = mascotMessages?.welcome;
    } else if (Array.isArray(mascotMessages?.[type])) {
      message = mascotMessages?.[type]?.[Math.floor(Math.random() * mascotMessages?.[type]?.length)];
    }
    
    setCurrentMessage(message);
    setShowMessage(true);
    
    setTimeout(() => {
      setShowMessage(false);
    }, 4000);
  };

  const handleHintClick = () => {
    setMascotState('helpful');
    showMascotMessage('hint');
    onHintRequest();
  };

  const handleEncouragementClick = () => {
    setMascotState('encouraging');
    showMascotMessage('encouragement');
    onEncouragement();
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end space-y-2">
      {/* Message Bubble */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-white border-2 border-primary rounded-2xl p-4 max-w-xs shadow-elevated relative"
          >
            <p className="text-sm text-text-primary font-medium">{currentMessage}</p>
            <div className="absolute bottom-0 right-6 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-primary transform translate-y-full"></div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Mascot Container */}
      <div className="relative">
        {/* Mascot Avatar */}
        <motion.div
          animate={{
            scale: mascotState === 'excited' ? [1, 1.1, 1] : 1,
            rotate: mascotState === 'helpful' ? [0, -5, 5, 0] : 0
          }}
          transition={{ duration: 0.6, repeat: mascotState === 'excited' ? Infinity : 0 }}
          className="w-20 h-20 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center shadow-elevated cursor-pointer hover:shadow-lg transition-all duration-300"
          onClick={() => setShowMessage(!showMessage)}
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
            {mascotState === 'excited' && (
              <Icon name="Zap" size={32} color="var(--color-achievement)" />
            )}
            {mascotState === 'helpful' && (
              <Icon name="Lightbulb" size={32} color="var(--color-secondary)" />
            )}
            {mascotState === 'encouraging' && (
              <Icon name="Heart" size={32} color="var(--color-error)" />
            )}
            {mascotState === 'concerned' && (
              <Icon name="HelpCircle" size={32} color="var(--color-warning)" />
            )}
            {mascotState === 'idle' && (
              <Icon name="Smile" size={32} color="var(--color-primary)" />
            )}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="absolute -left-16 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleHintClick}
            className="w-10 h-10 bg-warning rounded-full flex items-center justify-center shadow-soft hover:shadow-elevated transition-all duration-200"
            title="Get a hint"
          >
            <Icon name="Lightbulb" size={16} color="var(--color-warning-foreground)" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleEncouragementClick}
            className="w-10 h-10 bg-success rounded-full flex items-center justify-center shadow-soft hover:shadow-elevated transition-all duration-200"
            title="Get encouragement"
          >
            <Icon name="Heart" size={16} color="var(--color-success-foreground)" />
          </motion.button>
        </div>

        {/* Status Indicator */}
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-achievement rounded-full flex items-center justify-center">
          <Icon name="Star" size={12} color="var(--color-achievement-foreground)" />
        </div>
      </div>
    </div>
  );
};

export default MascotCompanion;
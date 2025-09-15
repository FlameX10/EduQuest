import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function DuolingoMascot({ emotion = 'idle', onAction }) {
  const [currentEmotion, setCurrentEmotion] = useState(emotion);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setCurrentEmotion(emotion);
    if (emotion !== 'idle') {
      setIsAnimating(true);
      setTimeout(() => {
        setIsAnimating(false);
        setCurrentEmotion('idle');
      }, 2000);
    }
  }, [emotion]);

  const getMascotStyle = () => {
    switch (currentEmotion) {
      case 'happy':
        return 'animate-mascot-celebration';
      case 'sad':
        return 'animate-shake';
      case 'cheering':
        return 'animate-mascot-wave';
      case 'idle':
      default:
        return 'animate-float';
    }
  };

  const getMascotColor = () => {
    switch (currentEmotion) {
      case 'happy':
        return 'from-green-400 to-green-600';
      case 'sad':
        return 'from-red-400 to-red-600';
      case 'cheering':
        return 'from-yellow-400 to-orange-500';
      case 'idle':
      default:
        return 'from-blue-400 to-blue-600';
    }
  };

  const getMascotExpression = () => {
    switch (currentEmotion) {
      case 'happy':
        return '😊';
      case 'sad':
        return '😢';
      case 'cheering':
        return '🎉';
      case 'idle':
      default:
        return '😊';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative cursor-pointer"
      onClick={() => onAction && onAction()}
    >
      {/* Main Mascot Body */}
      <motion.div
        className={`relative w-32 h-32 bg-gradient-to-br ${getMascotColor()} rounded-full shadow-2xl ${getMascotStyle()} gpu-accelerated`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Eyes */}
        <div className="absolute top-6 left-6 w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 0, 1] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
            className="w-4 h-4 bg-black rounded-full"
          />
        </div>
        <div className="absolute top-6 right-6 w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 0, 1] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
            className="w-4 h-4 bg-black rounded-full"
          />
        </div>

        {/* Mouth */}
        <motion.div
          animate={{ 
            scaleY: currentEmotion === 'happy' ? 1.2 : 1,
            scaleX: currentEmotion === 'happy' ? 1.1 : 1
          }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-8 h-4 bg-white rounded-full"
        />

        {/* Expression Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: isAnimating ? 1 : 0,
            scale: isAnimating ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 flex items-center justify-center text-4xl"
        >
          {getMascotExpression()}
        </motion.div>

        {/* Wings */}
        <motion.div
          animate={{ 
            rotate: currentEmotion === 'cheering' ? [0, 20, -20, 0] : [0, 5, -5, 0]
          }}
          transition={{ 
            duration: currentEmotion === 'cheering' ? 1 : 3, 
            repeat: Infinity 
          }}
          className="absolute -left-8 top-8 w-6 h-16 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
        />
        
        <motion.div
          animate={{ 
            rotate: currentEmotion === 'cheering' ? [0, -20, 20, 0] : [0, -5, 5, 0]
          }}
          transition={{ 
            duration: currentEmotion === 'cheering' ? 1 : 3, 
            repeat: Infinity 
          }}
          className="absolute -right-8 top-8 w-6 h-16 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"
        />

        {/* Body */}
        <div className="w-24 h-20 bg-gradient-to-b from-blue-600 to-blue-800 rounded-xl mx-auto mt-2 relative">
          {/* Chest Panel */}
          <div className="absolute inset-2 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white font-bold text-sm"
            >
              🎓
            </motion.div>
          </div>
        </div>

        {/* Legs */}
        <div className="flex justify-center space-x-2 mt-2">
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
            className="w-8 h-12 bg-gradient-to-b from-blue-600 to-blue-800 rounded-lg"
          />
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="w-8 h-12 bg-gradient-to-b from-blue-600 to-blue-800 rounded-lg"
          />
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 360]
        }}
        transition={{ 
          y: { duration: 3, repeat: Infinity },
          rotate: { duration: 8, repeat: Infinity }
        }}
        className="absolute -top-8 -right-8 w-6 h-6 bg-yellow-400 rounded-full opacity-80"
      />
      
      <motion.div
        animate={{ 
          y: [0, -15, 0],
          x: [0, 10, 0]
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          delay: 1
        }}
        className="absolute -bottom-4 -left-4 w-4 h-4 bg-green-400 rounded-full opacity-70"
      />

      {/* Speech Bubble */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: isAnimating ? 1 : 0,
          scale: isAnimating ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="absolute -top-20 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-lg"
      >
        <div className="text-sm font-medium text-gray-800">
          {currentEmotion === 'happy' && 'Great job! 🎉'}
          {currentEmotion === 'sad' && 'Try again! 💪'}
          {currentEmotion === 'cheering' && 'You\'re amazing! ⭐'}
          {currentEmotion === 'idle' && 'Ready to learn? 📚'}
        </div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
      </motion.div>

      {/* XP Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-xp-glow"
      >
        +10 XP
      </motion.div>
    </motion.div>
  );
}

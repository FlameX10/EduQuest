import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Trophy, Star, Target } from 'lucide-react';

export default function GamificationBar() {
  const [xp, setXp] = useState(1250);
  const [streak, setStreak] = useState(7);
  const [level, setLevel] = useState(5);
  const [badges, setBadges] = useState([
    { id: 1, name: 'First Steps', icon: '👶', earned: true },
    { id: 2, name: 'Week Warrior', icon: '⚔️', earned: true },
    { id: 3, name: 'Math Master', icon: '🧮', earned: true },
    { id: 4, name: 'Science Star', icon: '🔬', earned: false },
    { id: 5, name: 'Perfect Week', icon: '⭐', earned: false }
  ]);

  const xpToNextLevel = 2000;
  const currentLevelXp = 1000;
  const progressPercentage = ((xp - currentLevelXp) / (xpToNextLevel - currentLevelXp)) * 100;

  const addXp = (amount) => {
    setXp(prev => prev + amount);
  };

  const addStreak = () => {
    setStreak(prev => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-20 left-4 right-4 z-50 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-4 mx-auto max-w-4xl"
    >
      <div className="flex items-center justify-between space-x-4">
        {/* XP Progress Bar */}
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-bold text-gray-700">Level {level}</span>
            <span className="text-xs text-gray-500">{xp} XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progressPercentage, 100)}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full animate-xp-glow"
            />
          </div>
        </div>

        {/* Streak Counter */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-xl"
        >
          <Flame className="w-6 h-6 text-orange-500 animate-streak-flame" />
          <div className="text-center">
            <div className="text-lg font-bold text-orange-600">{streak}</div>
            <div className="text-xs text-orange-500">Day Streak</div>
          </div>
        </motion.div>

        {/* Badges */}
        <div className="flex space-x-2">
          {badges.slice(0, 3).map((badge, index) => (
            <motion.div
              key={badge.id}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.1 }}
              className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg ${
                badge.earned 
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 animate-badge-pop' 
                  : 'bg-gray-200 opacity-50'
              }`}
            >
              {badge.earned ? badge.icon : '🔒'}
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addXp(50)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-600 transition-colors"
          >
            +50 XP
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addStreak}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-bold hover:bg-orange-600 transition-colors"
          >
            +1 🔥
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const AchievementShowcase = ({ achievements }) => {
  const [selectedAchievement, setSelectedAchievement] = useState(null);

  const getAchievementColor = (rarity) => {
    const colorMap = {
      'Common': 'from-gray-400 to-gray-600',
      'Rare': 'from-blue-400 to-blue-600',
      'Epic': 'from-purple-400 to-purple-600',
      'Legendary': 'from-yellow-400 to-yellow-600'
    };
    return colorMap?.[rarity] || 'from-gray-400 to-gray-600';
  };

  const getRarityIcon = (rarity) => {
    const iconMap = {
      'Common': 'Award',
      'Rare': 'Star',
      'Epic': 'Crown',
      'Legendary': 'Trophy'
    };
    return iconMap?.[rarity] || 'Award';
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-poppins font-bold text-text-primary">Recent Achievements</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Trophy" size={16} color="var(--color-achievement)" />
          <span className="text-sm text-achievement-foreground font-medium">
            {achievements?.length} earned
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {achievements?.map((achievement, index) => (
          <motion.div
            key={achievement?.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.05, y: -2 }}
            className="relative cursor-pointer"
            onClick={() => setSelectedAchievement(achievement)}
          >
            <div className={`bg-gradient-to-br ${getAchievementColor(achievement?.rarity)} rounded-xl p-4 shadow-soft relative overflow-hidden`}>
              {/* Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                initial={{ x: '-100%' }}
                animate={{ x: '200%' }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              />
              
              {/* Achievement Icon */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                  <Icon name={getRarityIcon(achievement?.rarity)} size={24} color="white" />
                </div>
                <h4 className="font-poppins font-semibold text-white text-sm mb-1">
                  {achievement?.title}
                </h4>
                <p className="text-white/80 text-xs">{achievement?.category}</p>
              </div>

              {/* New Badge */}
              {achievement?.isNew && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-6 h-6 bg-error rounded-full flex items-center justify-center"
                >
                  <Icon name="Sparkles" size={12} color="white" />
                </motion.div>
              )}

              {/* Date Earned */}
              <div className="absolute bottom-1 right-1 text-white/60 text-xs">
                {formatDate(achievement?.dateEarned)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedAchievement(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-surface rounded-2xl p-6 max-w-md w-full border border-border shadow-elevated"
              onClick={(e) => e?.stopPropagation()}
            >
              <div className="text-center">
                {/* Achievement Icon */}
                <div className={`w-20 h-20 bg-gradient-to-br ${getAchievementColor(selectedAchievement?.rarity)} rounded-full flex items-center justify-center mx-auto mb-4 shadow-soft`}>
                  <Icon name={getRarityIcon(selectedAchievement?.rarity)} size={32} color="white" />
                </div>

                {/* Achievement Details */}
                <h3 className="text-xl font-poppins font-bold text-text-primary mb-2">
                  {selectedAchievement?.title}
                </h3>
                <p className="text-text-secondary mb-4">{selectedAchievement?.description}</p>

                {/* Achievement Stats */}
                <div className="bg-muted rounded-xl p-4 mb-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-xs text-text-secondary">Rarity</p>
                      <p className="font-semibold text-text-primary">{selectedAchievement?.rarity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-text-secondary">XP Reward</p>
                      <p className="font-semibold text-primary">{selectedAchievement?.xpReward} XP</p>
                    </div>
                  </div>
                </div>

                {/* Earning Criteria */}
                <div className="text-left mb-4">
                  <h4 className="font-semibold text-text-primary mb-2">How to earn:</h4>
                  <p className="text-sm text-text-secondary">{selectedAchievement?.criteria}</p>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedAchievement(null)}
                  className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:bg-primary/90 transition-smooth"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* View All Achievements */}
      <div className="mt-6 pt-4 border-t border-border text-center">
        <button className="text-primary hover:text-primary/80 font-medium text-sm transition-smooth">
          View All Achievements ({achievements?.length + 15} total)
        </button>
      </div>
    </div>
  );
};

export default AchievementShowcase;
import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const AchievementShowcase = ({ achievements, currentUser }) => {
  const getBadgeColor = (rarity) => {
    switch (rarity) {
      case 'legendary': return 'from-purple-500 to-pink-500';
      case 'epic': return 'from-blue-500 to-purple-500';
      case 'rare': return 'from-green-500 to-blue-500';
      case 'common': return 'from-gray-400 to-gray-500';
      default: return 'from-primary to-secondary';
    }
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const achievedDate = new Date(date);
    const diffInHours = Math.floor((now - achievedDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks}w ago`;
  };

  return (
    <div className="bg-surface border border-border rounded-gaming p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Recent Achievements</h3>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Award" size={16} />
          <span>{achievements?.length} achievements</span>
        </div>
      </div>
      <div className="space-y-4">
        {achievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className="flex items-center space-x-4 p-3 rounded-gaming hover:bg-muted transition-smooth"
          >
            {/* Achievement Badge */}
            <div className="relative">
              <div className={`w-12 h-12 bg-gradient-to-br ${getBadgeColor(achievement?.rarity)} rounded-gaming flex items-center justify-center shadow-soft`}>
                <Icon name={achievement?.icon} size={20} color="white" />
              </div>
              {achievement?.isNew && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              )}
            </div>

            {/* Achievement Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <h4 className="font-medium text-text-primary">{achievement?.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  achievement?.rarity === 'legendary' ? 'bg-purple-100 text-purple-800' :
                  achievement?.rarity === 'epic' ? 'bg-blue-100 text-blue-800' :
                  achievement?.rarity === 'rare'? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {achievement?.rarity}
                </span>
              </div>
              <p className="text-sm text-text-secondary mb-2">{achievement?.description}</p>
              <div className="flex items-center space-x-4 text-xs text-text-secondary">
                <div className="flex items-center space-x-1">
                  <Icon name="User" size={12} />
                  <span>{achievement?.earnedBy}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{getTimeAgo(achievement?.earnedAt)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={12} />
                  <span>+{achievement?.xpReward} XP</span>
                </div>
              </div>
            </div>

            {/* User Avatar */}
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-border">
              <Image
                src={achievement?.userAvatar}
                alt={achievement?.earnedBy}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="mt-6 text-center">
        <button className="text-primary hover:text-primary/80 font-medium text-sm transition-smooth">
          View All Achievements
        </button>
      </div>
    </div>
  );
};

export default AchievementShowcase;
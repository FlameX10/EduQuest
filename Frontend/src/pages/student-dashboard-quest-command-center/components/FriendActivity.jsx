import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FriendActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    const iconMap = {
      'achievement': 'Trophy',
      'level_up': 'TrendingUp',
      'streak': 'Flame',
      'quiz_complete': 'CheckCircle',
      'badge_earned': 'Award',
      'study_group': 'Users'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      'achievement': 'text-achievement bg-achievement/10',
      'level_up': 'text-primary bg-primary/10',
      'streak': 'text-accent bg-accent/10',
      'quiz_complete': 'text-success bg-success/10',
      'badge_earned': 'text-secondary bg-secondary/10',
      'study_group': 'text-trust bg-trust/10'
    };
    return colorMap?.[type] || 'text-text-secondary bg-muted';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-poppins font-bold text-text-primary">Friend Activity</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-text-secondary">Live</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities?.map((activity, index) => (
          <motion.div
            key={activity?.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex items-start space-x-3 p-3 hover:bg-muted rounded-xl transition-smooth cursor-pointer"
          >
            {/* Friend Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                <Image
                  src={activity?.friendAvatar}
                  alt={activity?.friendName}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Activity Type Badge */}
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={12} />
              </div>
            </div>

            {/* Activity Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-text-primary">
                    <span className="font-medium">{activity?.friendName}</span>
                    <span className="text-text-secondary ml-1">{activity?.description}</span>
                  </p>
                  
                  {/* Activity Details */}
                  {activity?.details && (
                    <div className="mt-1 flex items-center space-x-3">
                      {activity?.details?.subject && (
                        <span className="text-xs text-text-secondary bg-muted px-2 py-1 rounded-full">
                          {activity?.details?.subject}
                        </span>
                      )}
                      {activity?.details?.xp && (
                        <div className="flex items-center space-x-1">
                          <Icon name="Star" size={10} color="var(--color-primary)" />
                          <span className="text-xs text-primary font-medium">+{activity?.details?.xp} XP</span>
                        </div>
                      )}
                      {activity?.details?.level && (
                        <div className="flex items-center space-x-1">
                          <Icon name="TrendingUp" size={10} color="var(--color-success)" />
                          <span className="text-xs text-success font-medium">Level {activity?.details?.level}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Timestamp */}
                <span className="text-xs text-text-secondary flex-shrink-0 ml-2">
                  {formatTimeAgo(activity?.timestamp)}
                </span>
              </div>

              {/* Reaction Buttons */}
              <div className="flex items-center space-x-3 mt-2">
                <button className="flex items-center space-x-1 text-text-secondary hover:text-primary transition-smooth">
                  <Icon name="Heart" size={12} />
                  <span className="text-xs">{activity?.likes || 0}</span>
                </button>
                <button className="flex items-center space-x-1 text-text-secondary hover:text-secondary transition-smooth">
                  <Icon name="MessageCircle" size={12} />
                  <span className="text-xs">Cheer</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* View More & Add Friends */}
      <div className="mt-6 pt-4 border-t border-border space-y-3">
        <Link to="/community-leaderboards-competition-arena">
          <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-smooth">
            View All Activity
          </button>
        </Link>
        
        <div className="flex items-center space-x-2">
          <button className="flex-1 bg-primary/10 text-primary hover:bg-primary/20 py-2 px-3 rounded-lg text-sm font-medium transition-smooth">
            Find Friends
          </button>
          <button className="flex-1 bg-secondary/10 text-secondary hover:bg-secondary/20 py-2 px-3 rounded-lg text-sm font-medium transition-smooth">
            Invite Friends
          </button>
        </div>
      </div>
    </div>
  );
};

export default FriendActivity;
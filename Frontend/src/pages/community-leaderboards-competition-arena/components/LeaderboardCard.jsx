import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LeaderboardCard = ({ 
  rank, 
  user, 
  score, 
  change, 
  isCurrentUser = false,
  showBadge = false,
  badgeType = null,
  onSendEncouragement,
  onViewProfile 
}) => {
  const getRankIcon = (position) => {
    if (position === 1) return { icon: 'Crown', color: 'var(--color-achievement)' };
    if (position === 2) return { icon: 'Medal', color: '#C0C0C0' };
    if (position === 3) return { icon: 'Award', color: '#CD7F32' };
    return { icon: 'User', color: 'var(--color-text-secondary)' };
  };

  const getChangeIcon = () => {
    if (change > 0) return { icon: 'TrendingUp', color: 'var(--color-success)' };
    if (change < 0) return { icon: 'TrendingDown', color: 'var(--color-error)' };
    return { icon: 'Minus', color: 'var(--color-text-secondary)' };
  };

  const rankInfo = getRankIcon(rank);
  const changeInfo = getChangeIcon();

  return (
    <div className={`flex items-center justify-between p-4 rounded-gaming border-2 transition-smooth hover:shadow-soft ${
      isCurrentUser 
        ? 'bg-primary/10 border-primary shadow-soft' 
        : 'bg-surface border-border hover:border-primary/30'
    }`}>
      {/* Rank and User Info */}
      <div className="flex items-center space-x-4">
        {/* Rank */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted">
          <div className="flex flex-col items-center">
            <Icon name={rankInfo?.icon} size={16} color={rankInfo?.color} />
            <span className="text-xs font-bold text-text-primary">{rank}</span>
          </div>
        </div>

        {/* User Avatar and Info */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-border">
              <Image 
                src={user?.avatar} 
                alt={user?.name}
                className="w-full h-full object-cover"
              />
            </div>
            {showBadge && badgeType && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-achievement rounded-full flex items-center justify-center">
                <Icon name="Star" size={10} color="var(--color-achievement-foreground)" />
              </div>
            )}
          </div>
          
          <div>
            <h4 className={`font-medium ${isCurrentUser ? 'text-primary' : 'text-text-primary'}`}>
              {user?.name}
            </h4>
            <p className="text-xs text-text-secondary">{user?.grade}</p>
          </div>
        </div>
      </div>
      {/* Score and Actions */}
      <div className="flex items-center space-x-4">
        {/* Score */}
        <div className="text-right">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-primary">{score?.toLocaleString()}</span>
            <span className="text-sm text-text-secondary">XP</span>
          </div>
          
          {/* Change Indicator */}
          {change !== 0 && (
            <div className="flex items-center justify-end space-x-1 mt-1">
              <Icon name={changeInfo?.icon} size={12} color={changeInfo?.color} />
              <span className="text-xs" style={{ color: changeInfo?.color }}>
                {Math.abs(change)}
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {!isCurrentUser && (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSendEncouragement(user?.id)}
              className="p-2 rounded-full bg-secondary/10 hover:bg-secondary/20 transition-smooth"
              title="Send encouragement"
            >
              <Icon name="Heart" size={14} color="var(--color-secondary)" />
            </button>
            <button
              onClick={() => onViewProfile(user?.id)}
              className="p-2 rounded-full bg-muted hover:bg-border transition-smooth"
              title="View profile"
            >
              <Icon name="User" size={14} color="var(--color-text-secondary)" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeaderboardCard;
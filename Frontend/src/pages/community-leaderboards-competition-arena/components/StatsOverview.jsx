import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats, currentUser }) => {
  const statCards = [
    {
      id: 'rank',
      title: 'Current Rank',
      value: `#${stats?.currentRank}`,
      change: stats?.rankChange,
      icon: 'Trophy',
      color: 'var(--color-achievement)',
      bgColor: 'bg-achievement/10'
    },
    {
      id: 'xp',
      title: 'Total XP',
      value: stats?.totalXP?.toLocaleString(),
      change: stats?.xpChange,
      icon: 'Star',
      color: 'var(--color-primary)',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'streak',
      title: 'Learning Streak',
      value: `${stats?.streak} days`,
      change: stats?.streakChange,
      icon: 'Flame',
      color: 'var(--color-energy)',
      bgColor: 'bg-energy/10'
    },
    {
      id: 'challenges',
      title: 'Challenges Won',
      value: stats?.challengesWon,
      change: stats?.challengesChange,
      icon: 'Award',
      color: 'var(--color-secondary)',
      bgColor: 'bg-secondary/10'
    }
  ];

  const getChangeIcon = (change) => {
    if (change > 0) return { icon: 'TrendingUp', color: 'var(--color-success)' };
    if (change < 0) return { icon: 'TrendingDown', color: 'var(--color-error)' };
    return { icon: 'Minus', color: 'var(--color-text-secondary)' };
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards?.map((stat) => {
        const changeInfo = getChangeIcon(stat?.change);
        
        return (
          <div
            key={stat?.id}
            className={`${stat?.bgColor} border border-border rounded-gaming p-4 hover:shadow-soft transition-smooth`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-gaming flex items-center justify-center" style={{ backgroundColor: stat?.color }}>
                <Icon name={stat?.icon} size={20} color="white" />
              </div>
              {stat?.change !== 0 && (
                <div className="flex items-center space-x-1">
                  <Icon name={changeInfo?.icon} size={14} color={changeInfo?.color} />
                  <span className="text-xs font-medium" style={{ color: changeInfo?.color }}>
                    {Math.abs(stat?.change)}
                  </span>
                </div>
              )}
            </div>
            <div>
              <div className="text-2xl font-bold text-text-primary mb-1">
                {stat?.value}
              </div>
              <div className="text-sm text-text-secondary">
                {stat?.title}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsOverview;
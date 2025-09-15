import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeeklyChallenges = ({ challenges }) => {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const newTimeLeft = {};

      challenges?.forEach(challenge => {
        const endDate = new Date(challenge.endDate);
        const difference = endDate - now;

        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24));
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

          newTimeLeft[challenge.id] = { days, hours, minutes };
        } else {
          newTimeLeft[challenge.id] = { days: 0, hours: 0, minutes: 0 };
        }
      });

      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [challenges]);

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'from-success to-primary';
    if (progress >= 60) return 'from-primary to-secondary';
    if (progress >= 40) return 'from-secondary to-accent';
    return 'from-accent to-warning';
  };

  const getChallengeIcon = (type) => {
    const iconMap = {
      'streak': 'Flame',
      'xp': 'Star',
      'lessons': 'BookOpen',
      'quiz': 'Brain',
      'social': 'Users'
    };
    return iconMap?.[type] || 'Target';
  };

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-poppins font-bold text-text-primary">Weekly Challenges</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} color="var(--color-text-secondary)" />
          <span className="text-sm text-text-secondary">This Week</span>
        </div>
      </div>
      <div className="space-y-4">
        {challenges?.map((challenge, index) => (
          <motion.div
            key={challenge?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-gradient-to-r from-muted to-surface border border-border rounded-xl p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${getProgressColor(challenge?.progress)} rounded-lg flex items-center justify-center`}>
                  <Icon name={getChallengeIcon(challenge?.type)} size={20} color="white" />
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-text-primary">{challenge?.title}</h4>
                  <p className="text-sm text-text-secondary">{challenge?.description}</p>
                </div>
              </div>

              {/* Reward */}
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-1">
                  <Icon name="Gift" size={14} color="var(--color-achievement)" />
                  <span className="text-sm font-medium text-achievement-foreground">
                    {challenge?.reward}
                  </span>
                </div>
                <p className="text-xs text-text-secondary">Reward</p>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-text-secondary">
                  {challenge?.current} / {challenge?.target} {challenge?.unit}
                </span>
                <span className="text-sm font-medium text-primary">{challenge?.progress}%</span>
              </div>
              <div className="w-full bg-border rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${challenge?.progress}%` }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
                  className={`h-2 bg-gradient-to-r ${getProgressColor(challenge?.progress)} rounded-full relative`}
                >
                  <div className="absolute right-0 top-0 w-2 h-2 bg-white rounded-full shadow-sm"></div>
                </motion.div>
              </div>
            </div>

            {/* Time Left & Participants */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Countdown Timer */}
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={14} color="var(--color-text-secondary)" />
                  <span className="text-sm text-text-secondary">
                    {timeLeft?.[challenge?.id] ? (
                      `${timeLeft?.[challenge?.id]?.days}d ${timeLeft?.[challenge?.id]?.hours}h ${timeLeft?.[challenge?.id]?.minutes}m`
                    ) : (
                      'Loading...'
                    )}
                  </span>
                </div>

                {/* Participants */}
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={14} color="var(--color-text-secondary)" />
                  <span className="text-sm text-text-secondary">
                    {challenge?.participants?.toLocaleString()} participating
                  </span>
                </div>
              </div>

              {/* Action Button */}
              {challenge?.progress < 100 ? (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Play"
                  iconPosition="left"
                  iconSize={14}
                >
                  Continue
                </Button>
              ) : (
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                  <span className="text-sm font-medium">Completed!</span>
                </div>
              )}
            </div>

            {/* Challenge Status */}
            {challenge?.progress >= 100 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 pt-3 border-t border-border flex items-center justify-center space-x-2 text-success"
              >
                <Icon name="Trophy" size={16} color="var(--color-success)" />
                <span className="font-medium">Challenge Completed! Reward claimed.</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      {/* Challenge Leaderboard Link */}
      <div className="mt-6 pt-4 border-t border-border">
        <Button
          variant="ghost"
          fullWidth
          iconName="TrendingUp"
          iconPosition="right"
        >
          View Challenge Leaderboard
        </Button>
      </div>
    </div>
  );
};

export default WeeklyChallenges;
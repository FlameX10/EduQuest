import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CollaborativeChallenges = ({ challenges, onJoinChallenge, onCreateTeam }) => {
  const getProgressColor = (progress) => {
    if (progress >= 80) return 'var(--color-success)';
    if (progress >= 50) return 'var(--color-warning)';
    return 'var(--color-secondary)';
  };

  const getTimeRemaining = (endDate) => {
    const now = new Date();
    const end = new Date(endDate);
    const diff = end - now;
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">Team Challenges</h3>
        <Button
          variant="outline"
          iconName="Plus"
          iconPosition="left"
          onClick={onCreateTeam}
        >
          Create Team
        </Button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {challenges?.map((challenge) => (
          <div
            key={challenge?.id}
            className="bg-surface border border-border rounded-gaming p-6 hover:shadow-soft transition-smooth"
          >
            {/* Challenge Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-gaming flex items-center justify-center">
                  <Icon name={challenge?.icon} size={20} color="white" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary">{challenge?.title}</h4>
                  <p className="text-sm text-text-secondary">{challenge?.subject}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-primary">
                  {challenge?.reward?.toLocaleString()} XP
                </div>
                <div className="text-xs text-text-secondary">
                  {getTimeRemaining(challenge?.endDate)}
                </div>
              </div>
            </div>

            {/* Challenge Description */}
            <p className="text-sm text-text-secondary mb-4 line-clamp-2">
              {challenge?.description}
            </p>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-text-primary">Progress</span>
                <span className="text-sm text-text-secondary">{challenge?.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="h-2 rounded-full transition-smooth"
                  style={{
                    width: `${challenge?.progress}%`,
                    backgroundColor: getProgressColor(challenge?.progress)
                  }}
                />
              </div>
            </div>

            {/* Team Members */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {challenge?.teamMembers?.slice(0, 4)?.map((member, index) => (
                    <div
                      key={member?.id}
                      className="w-6 h-6 rounded-full border-2 border-surface overflow-hidden"
                    >
                      <Image
                        src={member?.avatar}
                        alt={member?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {challenge?.teamMembers?.length > 4 && (
                    <div className="w-6 h-6 rounded-full bg-muted border-2 border-surface flex items-center justify-center">
                      <span className="text-xs font-medium text-text-secondary">
                        +{challenge?.teamMembers?.length - 4}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-text-secondary">
                  {challenge?.teamMembers?.length}/{challenge?.maxMembers} members
                </span>
              </div>

              <div className="flex items-center space-x-1">
                <Icon name="Users" size={14} color="var(--color-text-secondary)" />
                <span className="text-sm text-text-secondary">{challenge?.teamsCount} teams</span>
              </div>
            </div>

            {/* Action Button */}
            <Button
              variant={challenge?.isJoined ? "outline" : "default"}
              fullWidth
              iconName={challenge?.isJoined ? "Check" : "UserPlus"}
              iconPosition="left"
              onClick={() => onJoinChallenge(challenge?.id)}
              disabled={challenge?.isJoined || challenge?.teamMembers?.length >= challenge?.maxMembers}
            >
              {challenge?.isJoined ? 'Joined' : 'Join Challenge'}
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborativeChallenges;
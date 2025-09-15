import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const ActiveQuests = ({ quests }) => {
  const getDifficultyColor = (difficulty) => {
    const colorMap = {
      'Beginner': 'text-success bg-success/10',
      'Intermediate': 'text-warning bg-warning/10',
      'Advanced': 'text-error bg-error/10',
      'Expert': 'text-accent bg-accent/10'
    };
    return colorMap?.[difficulty] || 'text-text-secondary bg-muted';
  };

  const getDifficultyStars = (difficulty) => {
    const starMap = {
      'Beginner': 1,
      'Intermediate': 2,
      'Advanced': 3,
      'Expert': 4
    };
    return starMap?.[difficulty] || 1;
  };

  const getSubjectIcon = (subject) => {
    const iconMap = {
      'Mathematics': 'Calculator',
      'Science': 'Microscope',
      'English': 'BookOpen',
      'History': 'Clock',
      'Geography': 'Globe',
      'Physics': 'Atom',
      'Chemistry': 'TestTube',
      'Biology': 'Leaf'
    };
    return iconMap?.[subject] || 'Book';
  };

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-poppins font-bold text-text-primary">Active Quests</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          <span className="text-sm text-text-secondary">{quests?.length} in progress</span>
        </div>
      </div>
      <div className="space-y-4">
        {quests?.map((quest, index) => (
          <motion.div
            key={quest?.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group bg-gradient-to-r from-muted to-surface border border-border rounded-xl p-4 hover:shadow-soft transition-smooth cursor-pointer"
          >
            <div className="flex items-start space-x-4">
              {/* Quest Thumbnail */}
              <div className="relative flex-shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
                  <Image
                    src={quest?.thumbnail}
                    alt={quest?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name={getSubjectIcon(quest?.subject)} size={12} color="white" />
                </div>
              </div>

              {/* Quest Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-poppins font-semibold text-text-primary group-hover:text-primary transition-smooth">
                      {quest?.title}
                    </h4>
                    <p className="text-sm text-text-secondary">{quest?.subject} • {quest?.chapter}</p>
                  </div>
                  
                  {/* Difficulty Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(4)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={12}
                        color={i < getDifficultyStars(quest?.difficulty) ? "var(--color-achievement)" : "var(--color-border)"}
                      />
                    ))}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-text-secondary">Progress</span>
                    <span className="text-xs font-medium text-primary">{quest?.progress}%</span>
                  </div>
                  <div className="w-full bg-border rounded-full h-1.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${quest?.progress}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 0.8, ease: "easeOut" }}
                      className="h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>

                {/* Quest Meta Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} color="var(--color-text-secondary)" />
                      <span className="text-xs text-text-secondary">{quest?.estimatedTime} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={12} color="var(--color-primary)" />
                      <span className="text-xs text-primary font-medium">{quest?.xpReward} XP</span>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(quest?.difficulty)}`}>
                      {quest?.difficulty}
                    </div>
                  </div>

                  {/* Continue Button */}
                  <Link to="/interactive-lesson-player-learning-adventure">
                    <Button
                      variant="default"
                      size="sm"
                      className="opacity-0 group-hover:opacity-100 transition-smooth"
                      iconName="Play"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Continue
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Quest Description */}
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-sm text-text-secondary line-clamp-2">{quest?.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      {/* View All Quests */}
      <div className="mt-6 pt-4 border-t border-border">
        <Link to="/interactive-lesson-player-learning-adventure">
          <Button
            variant="outline"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All Available Quests
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ActiveQuests;
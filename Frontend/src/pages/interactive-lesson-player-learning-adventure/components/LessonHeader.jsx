import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LessonHeader = ({ lessonTitle, subject, difficulty, timeEstimate, onExit, onSettings }) => {
  const difficultyConfig = {
    easy: { color: 'text-success', bg: 'bg-success/10', icon: 'Smile' },
    medium: { color: 'text-warning', bg: 'bg-warning/10', icon: 'Meh' },
    hard: { color: 'text-error', bg: 'bg-error/10', icon: 'Frown' }
  };

  const currentDifficulty = difficultyConfig?.[difficulty] || difficultyConfig?.medium;

  return (
    <div className="bg-surface border-b border-border px-6 py-4 shadow-soft">
      <div className="flex items-center justify-between">
        {/* Left Section - Lesson Info */}
        <div className="flex items-center space-x-4">
          {/* Subject Icon */}
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-gaming flex items-center justify-center shadow-soft">
            <Icon name="Calculator" size={24} color="white" />
          </div>

          {/* Lesson Details */}
          <div>
            <h1 className="text-xl font-poppins font-bold text-text-primary">
              {lessonTitle || "Quadratic Functions & Graphing"}
            </h1>
            <div className="flex items-center space-x-4 mt-1">
              <span className="text-sm font-medium text-text-secondary">
                {subject || "Algebra II"}
              </span>
              
              <div className="flex items-center space-x-1">
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${currentDifficulty?.bg}`}>
                  <Icon name={currentDifficulty?.icon} size={14} className={currentDifficulty?.color} />
                  <span className={`text-xs font-accent font-medium capitalize ${currentDifficulty?.color}`}>
                    {difficulty || "Medium"}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-text-muted">
                <Icon name="Clock" size={14} />
                <span className="text-xs font-accent">
                  {timeEstimate || "15"} min
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Section - Progress Indicator */}
        <div className="hidden md:flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} color="var(--color-primary)" />
            <span className="text-sm font-medium text-text-primary">Lesson 3 of 8</span>
          </div>
          
          <div className="w-32 bg-muted rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '37.5%' }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
          
          <span className="text-sm font-accent font-medium text-primary">38%</span>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-2">
          {/* Accessibility Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onSettings}
            title="Accessibility Settings"
          >
            <Icon name="Settings" size={20} />
          </Button>

          {/* Text-to-Speech Toggle */}
          <Button
            variant="ghost"
            size="icon"
            title="Text-to-Speech"
          >
            <Icon name="Volume2" size={20} />
          </Button>

          {/* Fullscreen Toggle */}
          <Button
            variant="ghost"
            size="icon"
            title="Fullscreen"
          >
            <Icon name="Maximize" size={20} />
          </Button>

          {/* Exit Lesson */}
          <Button
            variant="outline"
            iconName="X"
            onClick={onExit}
            className="ml-2"
          >
            Exit
          </Button>
        </div>
      </div>
      {/* Mobile Progress Bar */}
      <div className="md:hidden mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-primary">Lesson Progress</span>
          <span className="text-sm font-accent font-medium text-primary">3 of 8 complete</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '37.5%' }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default LessonHeader;
import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const QuestProgressMap = ({ currentLesson, totalLessons, completedSections, currentSection, upcomingSections }) => {
  const progressPercentage = (completedSections?.length / totalLessons) * 100;

  const sectionData = [
    { id: 1, title: "Introduction to Algebra", status: "completed", icon: "CheckCircle2", xp: 150 },
    { id: 2, title: "Linear Equations", status: "completed", icon: "CheckCircle2", xp: 200 },
    { id: 3, title: "Quadratic Functions", status: "current", icon: "Play", xp: 0 },
    { id: 4, title: "Graphing Techniques", status: "upcoming", icon: "Lock", xp: 0 },
    { id: 5, title: "Advanced Applications", status: "upcoming", icon: "Lock", xp: 0 },
    { id: 6, title: "Final Assessment", status: "upcoming", icon: "Trophy", xp: 0 }
  ];

  const getSectionColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'current': return 'text-primary';
      case 'upcoming': return 'text-text-muted';
      default: return 'text-text-muted';
    }
  };

  const getSectionBg = (status) => {
    switch (status) {
      case 'completed': return 'bg-success/10 border-success';
      case 'current': return 'bg-primary/10 border-primary';
      case 'upcoming': return 'bg-muted border-border';
      default: return 'bg-muted border-border';
    }
  };

  return (
    <div className="bg-surface border border-border rounded-gaming p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-poppins font-semibold text-text-primary">Quest Progress</h3>
          <p className="text-sm text-text-secondary">Algebra Adventure - Chapter 3</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Map" size={20} color="var(--color-primary)" />
          <span className="text-sm font-accent font-medium text-primary">
            {completedSections?.length}/{totalLessons} Complete
          </span>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-secondary">Overall Progress</span>
          <span className="text-sm font-accent font-medium text-primary">{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
          >
            <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse"></div>
          </motion.div>
        </div>
      </div>
      {/* Quest Map */}
      <div className="space-y-3">
        {sectionData?.map((section, index) => (
          <motion.div
            key={section?.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center space-x-4 p-4 rounded-gaming border-2 transition-all duration-300 ${getSectionBg(section?.status)} ${
              section?.status === 'current' ? 'ring-2 ring-primary/20' : ''
            }`}
          >
            {/* Section Icon */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              section?.status === 'completed' ? 'bg-success' : 
              section?.status === 'current' ? 'bg-primary' : 'bg-muted'
            }`}>
              <Icon 
                name={section?.icon} 
                size={20} 
                color={section?.status === 'upcoming' ? 'var(--color-text-muted)' : 'white'} 
              />
            </div>

            {/* Section Info */}
            <div className="flex-1">
              <h4 className={`font-medium ${getSectionColor(section?.status)}`}>
                {section?.title}
              </h4>
              <div className="flex items-center space-x-4 mt-1">
                {section?.status === 'completed' && (
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} color="var(--color-achievement)" />
                    <span className="text-xs text-achievement font-accent">+{section?.xp} XP</span>
                  </div>
                )}
                {section?.status === 'current' && (
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <span className="text-xs text-primary font-accent">In Progress</span>
                  </div>
                )}
                {section?.status === 'upcoming' && (
                  <span className="text-xs text-text-muted">Coming Soon</span>
                )}
              </div>
            </div>

            {/* Connection Line */}
            {index < sectionData?.length - 1 && (
              <div className="absolute left-9 top-full w-0.5 h-3 bg-border transform translate-y-0"></div>
            )}
          </motion.div>
        ))}
      </div>
      {/* Next Milestone */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-gaming border border-primary/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Icon name="Target" size={16} color="white" />
          </div>
          <div>
            <h5 className="font-medium text-text-primary">Next Milestone</h5>
            <p className="text-sm text-text-secondary">Complete 2 more sections to unlock Graphing Techniques</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestProgressMap;
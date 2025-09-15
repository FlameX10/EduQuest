import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const SubjectProgress = ({ subjects }) => {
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

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'from-success to-primary';
    if (progress >= 60) return 'from-primary to-secondary';
    if (progress >= 40) return 'from-secondary to-accent';
    return 'from-accent to-warning';
  };

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-poppins font-bold text-text-primary">Subject Progress</h3>
        <div className="flex items-center space-x-2 text-text-secondary">
          <Icon name="TrendingUp" size={16} />
          <span className="text-sm font-medium">This Week</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects?.map((subject, index) => (
          <motion.div
            key={subject?.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="bg-muted rounded-xl p-4 hover:shadow-soft transition-smooth cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${getProgressColor(subject?.progress)} rounded-lg flex items-center justify-center`}>
                  <Icon name={getSubjectIcon(subject?.name)} size={20} color="white" />
                </div>
                <div>
                  <h4 className="font-medium text-text-primary">{subject?.name}</h4>
                  <p className="text-xs text-text-secondary">Level {subject?.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{subject?.xp} XP</p>
                <p className="text-xs text-text-secondary">+{subject?.weeklyXp} this week</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative">
              <div className="w-full bg-border rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${subject?.progress}%` }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
                  className={`h-2 bg-gradient-to-r ${getProgressColor(subject?.progress)} rounded-full relative`}
                >
                  <div className="absolute right-0 top-0 w-2 h-2 bg-white rounded-full shadow-sm"></div>
                </motion.div>
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs text-text-secondary">{subject?.progress}% Complete</span>
                <span className="text-xs text-primary font-medium">
                  {subject?.nextMilestone} XP to next level
                </span>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <div className="flex items-center space-x-1">
                <Icon name="Target" size={12} color="var(--color-text-secondary)" />
                <span className="text-xs text-text-secondary">{subject?.lessonsCompleted} lessons</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={12} color="var(--color-text-secondary)" />
                <span className="text-xs text-text-secondary">{subject?.timeSpent}h studied</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Award" size={12} color="var(--color-achievement)" />
                <span className="text-xs text-achievement-foreground">{subject?.badges} badges</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SubjectProgress;
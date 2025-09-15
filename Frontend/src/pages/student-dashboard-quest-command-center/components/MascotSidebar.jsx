import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MascotSidebar = ({ studentPerformance, upcomingAssignments, helpResources }) => {
  const [mascotMood, setMascotMood] = useState('happy');
  const [mascotMessage, setMascotMessage] = useState('');

  useEffect(() => {
    // Determine mascot mood based on recent performance
    const recentScore = studentPerformance?.recentQuizScore;
    const streakDays = studentPerformance?.streakDays;

    if (recentScore >= 90 && streakDays >= 7) {
      setMascotMood('excited');
      setMascotMessage("You're absolutely crushing it! Keep up the amazing work! 🌟");
    } else if (recentScore >= 80 || streakDays >= 5) {
      setMascotMood('happy');
      setMascotMessage("Great progress! You're doing really well. Let's keep learning! 😊");
    } else if (recentScore >= 70 || streakDays >= 3) {
      setMascotMood('encouraging');
      setMascotMessage("You're making good progress! Every step counts. Keep going! 💪");
    } else {
      setMascotMood('supportive');
      setMascotMessage("Don't worry, everyone learns at their own pace. I'm here to help! 🤗");
    }
  }, [studentPerformance]);

  const getMascotAnimation = () => {
    switch (mascotMood) {
      case 'excited':
        return {
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0],
          transition: { duration: 2, repeat: Infinity }
        };
      case 'happy':
        return {
          y: [0, -5, 0],
          transition: { duration: 3, repeat: Infinity }
        };
      case 'encouraging':
        return {
          scale: [1, 1.05, 1],
          transition: { duration: 2, repeat: Infinity }
        };
      default:
        return {};
    }
  };

  const formatDueDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays < 7) return `Due in ${diffDays} days`;
    return date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getUrgencyColor = (dueDate) => {
    const date = new Date(dueDate);
    const now = new Date();
    const diffDays = Math.ceil((date - now) / (1000 * 60 * 60 * 24));

    if (diffDays <= 1) return 'text-error bg-error/10 border-error/20';
    if (diffDays <= 3) return 'text-warning bg-warning/10 border-warning/20';
    return 'text-text-secondary bg-muted border-border';
  };

  return (
    <div className="space-y-6">
      {/* Mascot Companion */}
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20">
        <div className="text-center">
          {/* Animated Mascot */}
          <motion.div
            animate={getMascotAnimation()}
            className="relative inline-block mb-4"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-soft">
              <Icon name="Zap" size={40} color="white" strokeWidth={2.5} />
            </div>
            
            {/* Mood Indicator */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-8 h-8 bg-achievement rounded-full flex items-center justify-center"
            >
              <Icon 
                name={mascotMood === 'excited' ? 'Star' : mascotMood === 'happy' ? 'Heart' : 'Smile'} 
                size={16} 
                color="var(--color-achievement-foreground)" 
              />
            </motion.div>
          </motion.div>

          {/* Mascot Message */}
          <div className="bg-white/50 rounded-xl p-3 mb-4">
            <p className="text-sm text-text-primary font-medium">{mascotMessage}</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/30 rounded-lg p-2">
              <p className="text-xs text-text-secondary">Recent Quiz</p>
              <p className="font-bold text-primary">{studentPerformance?.recentQuizScore}%</p>
            </div>
            <div className="bg-white/30 rounded-lg p-2">
              <p className="text-xs text-text-secondary">Study Time</p>
              <p className="font-bold text-secondary">{studentPerformance?.weeklyStudyTime}h</p>
            </div>
          </div>
        </div>
      </div>
      {/* Upcoming Assignments */}
      <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-poppins font-semibold text-text-primary">Upcoming</h4>
          <Icon name="Calendar" size={16} color="var(--color-text-secondary)" />
        </div>

        <div className="space-y-3">
          {upcomingAssignments?.slice(0, 3)?.map((assignment, index) => (
            <motion.div
              key={assignment?.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`p-3 rounded-lg border ${getUrgencyColor(assignment?.dueDate)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h5 className="font-medium text-text-primary text-sm truncate">
                    {assignment?.title}
                  </h5>
                  <p className="text-xs text-text-secondary">{assignment?.subject}</p>
                </div>
                <div className="ml-2 flex-shrink-0">
                  <p className="text-xs font-medium">{formatDueDate(assignment?.dueDate)}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {upcomingAssignments?.length > 3 && (
          <button className="w-full mt-3 text-sm text-primary hover:text-primary/80 font-medium transition-smooth">
            View all assignments ({upcomingAssignments?.length})
          </button>
        )}
      </div>
      {/* Quick Help */}
      <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-poppins font-semibold text-text-primary">Need Help?</h4>
          <Icon name="HelpCircle" size={16} color="var(--color-text-secondary)" />
        </div>

        <div className="space-y-3">
          {helpResources?.map((resource, index) => (
            <motion.div
              key={resource?.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                iconName={resource?.icon}
                iconPosition="left"
                iconSize={16}
                className="justify-start"
              >
                {resource?.title}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Study Groups */}
      <div className="bg-surface rounded-2xl p-6 border border-border shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-poppins font-semibold text-text-primary">Study Groups</h4>
          <Icon name="Users" size={16} color="var(--color-text-secondary)" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="BookOpen" size={16} color="white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-text-primary text-sm">Math Study Group</p>
              <p className="text-xs text-text-secondary">5 members • Active now</p>
            </div>
            <div className="w-2 h-2 bg-success rounded-full"></div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <Icon name="Microscope" size={16} color="white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-text-primary text-sm">Science Lab Partners</p>
              <p className="text-xs text-text-secondary">3 members • 2h ago</p>
            </div>
          </div>
        </div>

        <Link to="/community-leaderboards-competition-arena">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Plus"
            iconPosition="left"
            iconSize={14}
            className="mt-3"
          >
            Join Study Group
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default MascotSidebar;
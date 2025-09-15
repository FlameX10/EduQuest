import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      type: "quest_completed",
      student: {
        name: "Emma Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
      },
      action: "completed",
      target: "Algebra Fundamentals Quest",
      timestamp: "2 minutes ago",
      icon: "Trophy",
      color: "achievement"
    },
    {
      id: 2,
      type: "help_request",
      student: {
        name: "Marcus Thompson",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
      },
      action: "requested help with",
      target: "Quadratic Equations",
      timestamp: "5 minutes ago",
      icon: "HelpCircle",
      color: "warning"
    },
    {
      id: 3,
      type: "achievement_earned",
      student: {
        name: "Sofia Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
      },
      action: "earned achievement",
      target: "Math Master Badge",
      timestamp: "12 minutes ago",
      icon: "Award",
      color: "success"
    },
    {
      id: 4,
      type: "collaboration",
      student: {
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
      },
      action: "joined study group",
      target: "Geometry Explorers",
      timestamp: "18 minutes ago",
      icon: "Users",
      color: "secondary"
    },
    {
      id: 5,
      type: "streak_milestone",
      student: {
        name: "Zoe Williams",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
      },
      action: "reached",
      target: "10-day learning streak",
      timestamp: "25 minutes ago",
      icon: "Flame",
      color: "primary"
    },
    {
      id: 6,
      type: "assignment_submitted",
      student: {
        name: "Jordan Davis",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
      },
      action: "submitted",
      target: "Weekly Math Challenge",
      timestamp: "32 minutes ago",
      icon: "FileText",
      color: "trust"
    }
  ];

  const getActivityColor = (color) => {
    return `var(--color-${color})`;
  };

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-poppins font-bold text-text-primary">Recent Activity</h2>
          <p className="text-sm text-text-secondary mt-1">Live classroom updates</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-text-secondary">Live</span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted/50 rounded-gaming transition-smooth">
            <div className="relative flex-shrink-0">
              <Image
                src={activity?.student?.avatar}
                alt={activity?.student?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div 
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ backgroundColor: getActivityColor(activity?.color) }}
              >
                <Icon 
                  name={activity?.icon} 
                  size={12} 
                  color="white" 
                />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span className="font-poppins font-semibold text-text-primary">
                  {activity?.student?.name}
                </span>
                <span className="text-sm text-text-secondary">
                  {activity?.action}
                </span>
              </div>
              <p className="text-sm font-medium text-text-primary mb-1">
                {activity?.target}
              </p>
              <div className="flex items-center space-x-2 text-xs text-text-secondary">
                <Icon name="Clock" size={12} />
                <span>{activity?.timestamp}</span>
              </div>
            </div>

            <button className="p-2 hover:bg-primary/10 rounded-gaming transition-smooth opacity-0 group-hover:opacity-100">
              <Icon name="MoreHorizontal" size={16} className="text-text-secondary" />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-center text-sm text-primary hover:text-primary/80 font-medium py-2">
          View All Activity
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;
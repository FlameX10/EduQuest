import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const StudentProgress = () => {
  const [selectedClass, setSelectedClass] = useState('Math 7A');

  const classes = ['Math 7A', 'Science 8B', 'History 9C'];

  const students = [
    {
      id: 1,
      name: "Emma Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      level: 12,
      xp: 2450,
      streak: 7,
      completedQuests: 18,
      status: "active",
      lastActive: "2 min ago",
      progress: 85
    },
    {
      id: 2,
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      level: 10,
      xp: 1890,
      streak: 12,
      completedQuests: 15,
      status: "struggling",
      lastActive: "1 hour ago",
      progress: 62
    },
    {
      id: 3,
      name: "Sofia Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      level: 15,
      xp: 3200,
      streak: 15,
      completedQuests: 22,
      status: "excelling",
      lastActive: "5 min ago",
      progress: 95
    },
    {
      id: 4,
      name: "Marcus Thompson",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      level: 8,
      xp: 1420,
      streak: 3,
      completedQuests: 12,
      status: "needs_help",
      lastActive: "3 hours ago",
      progress: 45
    },
    {
      id: 5,
      name: "Zoe Williams",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      level: 11,
      xp: 2100,
      streak: 9,
      completedQuests: 16,
      status: "active",
      lastActive: "15 min ago",
      progress: 78
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excelling': return 'text-success bg-success/10';
      case 'active': return 'text-primary bg-primary/10';
      case 'struggling': return 'text-warning bg-warning/10';
      case 'needs_help': return 'text-error bg-error/10';
      default: return 'text-text-secondary bg-muted';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'excelling': return 'Excelling';
      case 'active': return 'Active';
      case 'struggling': return 'Struggling';
      case 'needs_help': return 'Needs Help';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-poppins font-bold text-text-primary">Student Progress</h2>
          <p className="text-sm text-text-secondary mt-1">Monitor individual performance</p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e?.target?.value)}
            className="px-3 py-2 bg-muted border border-border rounded-gaming text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {classes?.map((className) => (
              <option key={className} value={className}>{className}</option>
            ))}
          </select>
          <Icon name="Filter" size={18} className="text-text-secondary" />
        </div>
      </div>
      <div className="space-y-4">
        {students?.map((student) => (
          <div key={student?.id} className="flex items-center space-x-4 p-4 bg-muted/50 rounded-gaming border border-border/50 hover:bg-muted transition-smooth">
            <div className="relative">
              <Image
                src={student?.avatar}
                alt={student?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white">
                {student?.level}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-poppins font-semibold text-text-primary truncate">{student?.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student?.status)}`}>
                  {getStatusText(student?.status)}
                </span>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-text-secondary mb-2">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-primary" />
                  <span>{student?.xp} XP</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Flame" size={14} className="text-achievement" />
                  <span>{student?.streak} day streak</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Trophy" size={14} className="text-secondary" />
                  <span>{student?.completedQuests} quests</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{student?.lastActive}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-border rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${student?.progress}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-text-primary">{student?.progress}%</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-primary/10 rounded-gaming transition-smooth">
                <Icon name="MessageSquare" size={16} className="text-text-secondary hover:text-primary" />
              </button>
              <button className="p-2 hover:bg-secondary/10 rounded-gaming transition-smooth">
                <Icon name="BarChart3" size={16} className="text-text-secondary hover:text-secondary" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Showing 5 of 28 students</span>
          <button className="text-primary hover:text-primary/80 font-medium">View All Students</button>
        </div>
      </div>
    </div>
  );
};

export default StudentProgress;
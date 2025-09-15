import React from 'react';
import Icon from '../../../components/AppIcon';

const ClassroomOverview = () => {
  const classroomStats = [
    {
      id: 1,
      title: "Active Students",
      value: "28",
      change: "+3 this week",
      icon: "Users",
      color: "primary",
      bgColor: "bg-primary/10"
    },
    {
      id: 2,
      title: "Completed Quests",
      value: "156",
      change: "+24 today",
      icon: "Trophy",
      color: "achievement",
      bgColor: "bg-achievement/10"
    },
    {
      id: 3,
      title: "Average Engagement",
      value: "87%",
      change: "+5% this month",
      icon: "TrendingUp",
      color: "success",
      bgColor: "bg-success/10"
    },
    {
      id: 4,
      title: "Help Requests",
      value: "12",
      change: "3 pending",
      icon: "HelpCircle",
      color: "warning",
      bgColor: "bg-warning/10"
    }
  ];

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-poppins font-bold text-text-primary">Classroom Overview</h2>
          <p className="text-sm text-text-secondary mt-1">Real-time insights for your classes</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Clock" size={16} />
          <span>Updated 2 min ago</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {classroomStats?.map((stat) => (
          <div key={stat?.id} className={`${stat?.bgColor} rounded-gaming p-4 border border-border/50`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-gaming flex items-center justify-center ${stat?.bgColor?.replace('/10', '/20')}`}>
                <Icon 
                  name={stat?.icon} 
                  size={20} 
                  color={`var(--color-${stat?.color})`} 
                />
              </div>
              <Icon name="TrendingUp" size={16} className="text-success" />
            </div>
            <div>
              <h3 className="text-2xl font-poppins font-bold text-text-primary mb-1">{stat?.value}</h3>
              <p className="text-xs text-text-secondary mb-1">{stat?.title}</p>
              <p className="text-xs text-success font-medium">{stat?.change}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassroomOverview;
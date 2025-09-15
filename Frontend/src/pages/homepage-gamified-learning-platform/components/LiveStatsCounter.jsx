import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const LiveStatsCounter = () => {
  const [stats, setStats] = useState({
    lessonsCompleted: 847293,
    totalXP: 15847392,
    activeStreaks: 23847,
    studentsOnline: 4829
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        lessonsCompleted: prev?.lessonsCompleted + Math.floor(Math.random() * 5) + 1,
        totalXP: prev?.totalXP + Math.floor(Math.random() * 100) + 50,
        activeStreaks: prev?.activeStreaks + Math.floor(Math.random() * 3),
        studentsOnline: prev?.studentsOnline + Math.floor(Math.random() * 10) - 5
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000)?.toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000)?.toFixed(1) + 'K';
    }
    return num?.toLocaleString();
  };

  const statItems = [
    {
      icon: "BookOpen",
      label: "Lessons Completed Today",
      value: stats?.lessonsCompleted,
      color: "primary",
      bgColor: "bg-primary/10",
      iconColor: "var(--color-primary)",
      suffix: ""
    },
    {
      icon: "Zap",
      label: "Total XP Earned by Community",
      value: stats?.totalXP,
      color: "secondary",
      bgColor: "bg-secondary/10",
      iconColor: "var(--color-secondary)",
      suffix: ""
    },
    {
      icon: "Flame",
      label: "Active Learning Streaks",
      value: stats?.activeStreaks,
      color: "achievement",
      bgColor: "bg-achievement/10",
      iconColor: "var(--color-achievement)",
      suffix: ""
    },
    {
      icon: "Users",
      label: "Students Online Now",
      value: stats?.studentsOnline,
      color: "accent",
      bgColor: "bg-accent/10",
      iconColor: "var(--color-accent)",
      suffix: ""
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-text-primary mb-4">
            Learning Happens Every Second
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Join a thriving community of learners making progress right now. These numbers update in real-time!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statItems?.map((stat, index) => (
            <div
              key={stat?.label}
              className="bg-card border border-border rounded-gaming shadow-soft p-6 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute inset-0 ${stat?.bgColor} opacity-0 group-hover:opacity-100 transition-smooth`} />
              
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 ${stat?.bgColor} rounded-gaming mb-4 relative z-10 group-hover:scale-105 transition-all duration-300`}>
                <Icon name={stat?.icon} size={32} color={stat?.iconColor} />
              </div>

              {/* Counter */}
              <div className="relative z-10">
                <div className={`text-3xl md:text-4xl font-bold text-${stat?.color} mb-2 font-accent`}>
                  {formatNumber(stat?.value)}
                  {stat?.suffix}
                </div>
                <p className="text-text-secondary font-medium text-sm leading-tight">
                  {stat?.label}
                </p>
              </div>

              {/* Live Indicator */}
              <div className="absolute top-3 right-3 flex items-center space-x-1">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-xs text-success font-medium">LIVE</span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <div className="bg-card border border-border rounded-gaming p-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-3">
              <Icon name="TrendingUp" size={20} color="var(--color-success)" />
              <span className="text-success font-medium">Growing Every Day</span>
            </div>
            <p className="text-text-secondary">
              Our community has grown by <strong className="text-primary">340%</strong> this year, with students from over <strong className="text-secondary">50 countries</strong> learning together on EduQuest Academy.
            </p>
          </div>
        </div>

        {/* Real-time Activity Feed */}
        <div className="mt-12">
          <h3 className="text-xl font-poppins font-semibold text-text-primary text-center mb-6">
            Recent Achievements
          </h3>
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { name: "Alex M.", achievement: "Completed Algebra Quest", time: "2 min ago", icon: "Trophy" },
              { name: "Sarah K.", achievement: "50-day streak milestone", time: "5 min ago", icon: "Flame" },
              { name: "Jordan L.", achievement: "Science Champion badge", time: "8 min ago", icon: "Award" }
            ]?.map((activity, index) => (
              <div
                key={index}
                className="bg-muted rounded-gaming p-4 flex items-center space-x-3"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name={activity?.icon} size={16} color="var(--color-primary)" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{activity?.name}</p>
                  <p className="text-xs text-text-secondary">{activity?.achievement}</p>
                </div>
                <span className="text-xs text-text-muted">{activity?.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStatsCounter;
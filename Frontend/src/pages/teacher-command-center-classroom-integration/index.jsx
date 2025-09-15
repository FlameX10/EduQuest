import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ClassroomOverview from './components/ClassroomOverview';
import QuickActions from './components/QuickActions';
import StudentProgress from './components/StudentProgress';
import RecentActivity from './components/RecentActivity';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import QuestCreator from './components/QuestCreator';

const TeacherCommandCenter = () => {
  const [activeView, setActiveView] = useState('overview');

  const navigationTabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'students', label: 'Students', icon: 'Users' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'creator', label: 'Quest Creator', icon: 'Plus' },
    { id: 'activity', label: 'Activity', icon: 'Activity' }
  ];

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return (
          <div className="space-y-6">
            <ClassroomOverview />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <StudentProgress />
              </div>
              <div>
                <QuickActions />
              </div>
            </div>
          </div>
        );
      case 'students':
        return (
          <div className="space-y-6">
            <StudentProgress />
            <RecentActivity />
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <AnalyticsDashboard />
          </div>
        );
      case 'creator':
        return (
          <div className="space-y-6">
            <QuestCreator />
          </div>
        );
      case 'activity':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity />
              <QuickActions />
            </div>
            <ClassroomOverview />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-achievement/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-gaming flex items-center justify-center shadow-soft">
                    <Icon name="GraduationCap" size={24} color="white" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-poppins font-bold text-text-primary">Teacher Command Center</h1>
                    <p className="text-text-secondary">Manage your classroom with gamified learning tools</p>
                  </div>
                </div>
              </div>
              
              <div className="hidden md:flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-4 py-2 bg-surface rounded-gaming border border-border shadow-soft">
                  <Icon name="Calendar" size={16} className="text-text-secondary" />
                  <span className="text-sm font-medium text-text-primary">
                    {new Date()?.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-gaming border border-primary/20">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-primary">3 Active Classes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-surface border-b border-border sticky top-16 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-1 overflow-x-auto py-4">
              {navigationTabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveView(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-gaming transition-smooth whitespace-nowrap ${
                    activeView === tab?.id
                      ? 'bg-primary text-primary-foreground shadow-soft'
                      : 'text-text-secondary hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span className="font-medium">{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </div>

        {/* Floating Help Button */}
        <div className="fixed bottom-6 right-6 z-50">
          <button className="w-14 h-14 bg-gradient-to-br from-secondary to-primary rounded-full shadow-elevated flex items-center justify-center hover:scale-105 transition-all duration-300">
            <Icon name="HelpCircle" size={24} color="white" />
          </button>
        </div>
      </main>
    </div>
  );
};

export default TeacherCommandCenter;
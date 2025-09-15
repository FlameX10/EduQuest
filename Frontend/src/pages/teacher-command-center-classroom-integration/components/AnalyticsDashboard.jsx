import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsDashboard = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  const engagementData = [
    { day: 'Mon', engagement: 85, completion: 78 },
    { day: 'Tue', engagement: 92, completion: 85 },
    { day: 'Wed', engagement: 78, completion: 72 },
    { day: 'Thu', engagement: 88, completion: 82 },
    { day: 'Fri', engagement: 95, completion: 90 },
    { day: 'Sat', engagement: 65, completion: 58 },
    { day: 'Sun', engagement: 70, completion: 65 }
  ];

  const progressData = [
    { week: 'Week 1', progress: 65 },
    { week: 'Week 2', progress: 72 },
    { week: 'Week 3', progress: 78 },
    { week: 'Week 4', progress: 85 },
    { week: 'Week 5', progress: 82 },
    { week: 'Week 6', progress: 88 }
  ];

  const subjectDistribution = [
    { name: 'Math', value: 35, color: '#58CC02' },
    { name: 'Science', value: 25, color: '#1CB0F6' },
    { name: 'History', value: 20, color: '#FF9600' },
    { name: 'English', value: 20, color: '#FFD43B' }
  ];

  const timeframes = [
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' }
  ];

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-poppins font-bold text-text-primary">Analytics Dashboard</h2>
          <p className="text-sm text-text-secondary mt-1">Comprehensive learning insights</p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e?.target?.value)}
            className="px-3 py-2 bg-muted border border-border rounded-gaming text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {timeframes?.map((timeframe) => (
              <option key={timeframe?.value} value={timeframe?.value}>{timeframe?.label}</option>
            ))}
          </select>
          <button className="p-2 hover:bg-primary/10 rounded-gaming transition-smooth">
            <Icon name="Download" size={18} className="text-text-secondary hover:text-primary" />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Engagement Chart */}
        <div className="bg-muted/30 rounded-gaming p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-poppins font-semibold text-text-primary">Daily Engagement</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-text-secondary">Engagement</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-secondary rounded-full"></div>
                <span className="text-text-secondary">Completion</span>
              </div>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-text-secondary)" />
                <YAxis stroke="var(--color-text-secondary)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="engagement" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completion" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Trend */}
        <div className="bg-muted/30 rounded-gaming p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-poppins font-semibold text-text-primary">Progress Trend</h3>
            <div className="flex items-center space-x-2 text-sm text-success">
              <Icon name="TrendingUp" size={16} />
              <span>+12% improvement</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-text-secondary)" />
                <YAxis stroke="var(--color-text-secondary)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="var(--color-success)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Distribution */}
        <div className="bg-muted/30 rounded-gaming p-4">
          <h3 className="font-poppins font-semibold text-text-primary mb-4">Subject Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {subjectDistribution?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {subjectDistribution?.map((subject, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: subject?.color }}
                  ></div>
                  <span className="text-text-secondary">{subject?.name}</span>
                </div>
                <span className="font-medium text-text-primary">{subject?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="lg:col-span-2 bg-muted/30 rounded-gaming p-4">
          <h3 className="font-poppins font-semibold text-text-primary mb-4">Key Performance Indicators</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-surface rounded-gaming border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-gaming flex items-center justify-center mx-auto mb-2">
                <Icon name="Target" size={24} className="text-primary" />
              </div>
              <h4 className="text-2xl font-poppins font-bold text-text-primary">94%</h4>
              <p className="text-sm text-text-secondary">Quest Completion Rate</p>
            </div>
            <div className="text-center p-4 bg-surface rounded-gaming border border-border">
              <div className="w-12 h-12 bg-achievement/10 rounded-gaming flex items-center justify-center mx-auto mb-2">
                <Icon name="Clock" size={24} className="text-achievement" />
              </div>
              <h4 className="text-2xl font-poppins font-bold text-text-primary">24m</h4>
              <p className="text-sm text-text-secondary">Avg. Session Time</p>
            </div>
            <div className="text-center p-4 bg-surface rounded-gaming border border-border">
              <div className="w-12 h-12 bg-success/10 rounded-gaming flex items-center justify-center mx-auto mb-2">
                <Icon name="Users" size={24} className="text-success" />
              </div>
              <h4 className="text-2xl font-poppins font-bold text-text-primary">89%</h4>
              <p className="text-sm text-text-secondary">Active Participation</p>
            </div>
            <div className="text-center p-4 bg-surface rounded-gaming border border-border">
              <div className="w-12 h-12 bg-secondary/10 rounded-gaming flex items-center justify-center mx-auto mb-2">
                <Icon name="TrendingUp" size={24} className="text-secondary" />
              </div>
              <h4 className="text-2xl font-poppins font-bold text-text-primary">+15%</h4>
              <p className="text-sm text-text-secondary">Grade Improvement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
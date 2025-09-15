import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const WelcomeHero = ({ onStartPlacement }) => {
  const mascots = [
    {
      grade: "6-8",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop&crop=face",
      name: "Zara Explorer",
      description: "Your middle school adventure guide"
    },
    {
      grade: "9-10",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      name: "Alex Scholar",
      description: "Your high school learning companion"
    },
    {
      grade: "11-12",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
      name: "Maya Mentor",
      description: "Your college prep specialist"
    }
  ];

  const features = [
    {
      icon: "Zap",
      title: "Adaptive Learning",
      description: "Content adjusts to your pace and learning style"
    },
    {
      icon: "Trophy",
      title: "Achievement System",
      description: "Earn badges, streaks, and XP for your progress"
    },
    {
      icon: "Users",
      title: "Peer Learning",
      description: "Study groups and friendly competition"
    },
    {
      icon: "BarChart3",
      title: "Progress Tracking",
      description: "Detailed analytics for students and parents"
    }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary rounded-full blur-xl"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-secondary rounded-full blur-lg"></div>
        <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-accent rounded-full blur-xl"></div>
        <div className="absolute bottom-32 right-1/3 w-12 h-12 bg-achievement rounded-full blur-lg"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
              >
                <Icon name="Sparkles" size={16} />
                <span>Welcome to EduQuest Academy</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight"
              >
                Choose Your
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> Learning Adventure</span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                Transform your education into an exciting quest! Select your grade level to unlock personalized learning experiences, meet your dedicated mascot companion, and join thousands of students on their academic adventures.
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={onStartPlacement}
                iconName="Brain"
                iconPosition="left"
                className="text-lg px-8 py-4"
              >
                Take Smart Assessment
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4"
                onClick={() => document.getElementById('grade-selection')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Browse All Grades
              </Button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25K+</div>
                <div className="text-sm text-gray-600">Active Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-secondary">500+</div>
                <div className="text-sm text-gray-600">Interactive Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-achievement">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Mascots & Features */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Mascot Showcase */}
            <div className="bg-white rounded-2xl p-6 shadow-soft border border-gray-200">
              <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Meet Your Learning Companions</h3>
              <div className="grid grid-cols-3 gap-4">
                {mascots?.map((mascot, index) => (
                  <motion.div
                    key={mascot?.grade}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="text-center group"
                  >
                    <div className="relative mb-3">
                      <div className="w-16 h-16 mx-auto rounded-full overflow-hidden border-3 border-gray-200 group-hover:border-primary transition-colors">
                        <Image 
                          src={mascot?.image} 
                          alt={mascot?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="Star" size={12} color="white" />
                      </div>
                    </div>
                    <div className="text-xs font-semibold text-gray-800">{mascot?.name}</div>
                    <div className="text-xs text-gray-500 mb-1">Grades {mascot?.grade}</div>
                    <div className="text-xs text-gray-600">{mascot?.description}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features?.map((feature, index) => (
                <motion.div
                  key={feature?.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-soft border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={feature?.icon} size={18} color="var(--color-primary)" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">{feature?.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{feature?.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 border border-primary/20"
            >
              <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-primary)" />
                  <span>COPPA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} color="var(--color-secondary)" />
                  <span>EdTech Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Heart" size={16} color="var(--color-accent)" />
                  <span>Parent Approved</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeHero;
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background to-muted/30 flex items-center">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Main Title */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-poppins font-bold text-text-primary leading-tight"
            >
              <div className="mb-4">Level Up Your</div>
              <div className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Learning Adventure
              </div>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Transform your education into an epic quest! Earn XP, unlock achievements, and compete with friends while mastering subjects from Math to Science.
            </motion.p>

            {/* Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link to="/grade-selection-gateway-learning-world-portal">
                <Button 
                  variant="default" 
                  size="lg" 
                  iconName="Zap" 
                  iconPosition="left"
                  className="w-full sm:w-auto text-lg px-8 py-4"
                >
                  Start Your Quest
                </Button>
              </Link>
              
              <Link to="/student-dashboard-quest-command-center">
                <Button 
                  variant="outline" 
                  size="lg" 
                  iconName="Play" 
                  iconPosition="left"
                  className="w-full sm:w-auto text-lg px-8 py-4"
                >
                  Watch Demo
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex items-center justify-center lg:justify-start gap-8 mt-12"
            >
              {[
                { number: "50K+", label: "Active Learners", color: "text-primary" },
                { number: "1M+", label: "Lessons Completed", color: "text-secondary" },
                { number: "98%", label: "Success Rate", color: "text-accent" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-2xl font-bold ${stat.color} mb-1`}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Simple Icon */}
          <div className="flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="w-80 h-80 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl flex items-center justify-center border border-primary/20 shadow-lg">
                <div className="w-48 h-48 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-xl">
                  <Icon name="Zap" size={80} color="white" strokeWidth={2} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
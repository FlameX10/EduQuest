import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/10 rounded-full blur-lg" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Students */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-gaming p-8 border border-white/20">
              <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-gaming flex items-center justify-center">
                  <Icon name="Zap" size={24} color="white" />
                </div>
                <h3 className="text-2xl font-poppins font-bold text-white">For Students</h3>
              </div>
              
              <h4 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4 leading-tight">
                Start Your Epic Learning Quest
              </h4>
              
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                Transform your education into an adventure! Earn XP, unlock achievements, and compete with friends while mastering every subject from Math to Science.
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {[
                  { icon: "Star", text: "Earn XP and unlock achievements" },
                  { icon: "Users", text: "Compete with friends globally" },
                  { icon: "Target", text: "Personalized learning paths" },
                  { icon: "Trophy", text: "Celebrate every milestone" }
                ]?.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <Icon name={feature?.icon} size={14} color="white" />
                    </div>
                    <span className="text-white/90">{feature?.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/grade-selection-gateway-learning-world-portal" className="flex-1">
                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="Rocket"
                    iconPosition="left"
                    className="bg-white text-primary hover:bg-white/90 shadow-elevated"
                  >
                    Start Your Quest
                  </Button>
                </Link>
                
                <Link to="/interactive-lesson-player-learning-adventure" className="flex-1">
                  <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    iconName="Play"
                    iconPosition="left"
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  >
                    Try Demo
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center justify-center lg:justify-start space-x-6 mt-6 pt-6 border-t border-white/20">
                <div className="text-center">
                  <div className="text-xl font-bold text-white">Free</div>
                  <div className="text-xs text-white/70">Forever</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">2 min</div>
                  <div className="text-xs text-white/70">Setup</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">50K+</div>
                  <div className="text-xs text-white/70">Students</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Parents */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-gaming p-8 border border-white/20">
              <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                <div className="w-12 h-12 bg-white/20 rounded-gaming flex items-center justify-center">
                  <Icon name="Heart" size={24} color="white" />
                </div>
                <h3 className="text-2xl font-poppins font-bold text-white">For Parents</h3>
              </div>
              
              <h4 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4 leading-tight">
                Watch Their Progress Soar
              </h4>
              
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                Get detailed insights into your child's learning journey. Track their progress, celebrate achievements, and support their educational growth.
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-8">
                {[
                  { icon: "BarChart3", text: "Detailed progress analytics" },
                  { icon: "Bell", text: "Achievement notifications" },
                  { icon: "Calendar", text: "Learning schedule insights" },
                  { icon: "Shield", text: "Safe learning environment" }
                ]?.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <Icon name={feature?.icon} size={14} color="white" />
                    </div>
                    <span className="text-white/90">{feature?.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/student-dashboard-quest-command-center" className="flex-1">
                  <Button
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="Eye"
                    iconPosition="left"
                    className="bg-white text-primary hover:bg-white/90 shadow-elevated"
                  >
                    See Their Progress
                  </Button>
                </Link>
                
                <Link to="/teacher-command-center-classroom-integration" className="flex-1">
                  <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    iconName="Users"
                    iconPosition="left"
                    className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  >
                    For Teachers
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center lg:justify-start space-x-6 mt-6 pt-6 border-t border-white/20">
                <div className="text-center">
                  <div className="text-xl font-bold text-white">COPPA</div>
                  <div className="text-xs text-white/70">Compliant</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">FERPA</div>
                  <div className="text-xs text-white/70">Certified</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-white">98%</div>
                  <div className="text-xs text-white/70">Parent Approval</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-gaming p-8 border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-poppins font-bold text-white mb-4">
              Ready to Transform Learning?
            </h3>
            <p className="text-white/90 mb-6">
              Join thousands of students and parents who have already discovered the joy of gamified education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/grade-selection-gateway-learning-world-portal">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Sparkles"
                  iconPosition="left"
                  className="bg-white text-primary hover:bg-white/90 shadow-elevated"
                >
                  Get Started Free
                </Button>
              </Link>
              <Link to="/community-leaderboards-competition-arena">
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Trophy"
                  iconPosition="left"
                  className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                >
                  View Leaderboards
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
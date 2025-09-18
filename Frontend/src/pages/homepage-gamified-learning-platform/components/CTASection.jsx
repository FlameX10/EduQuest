import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
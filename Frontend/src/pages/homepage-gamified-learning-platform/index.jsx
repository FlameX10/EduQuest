import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import GradePortals from './components/GradePortals';
import InteractiveDemoWidget from './components/InteractiveDemoWidget';
import ValuePropositions from './components/ValuePropositions';
import StudentTestimonials from './components/StudentTestimonials';
import LiveStatsCounter from './components/LiveStatsCounter';
import CTASection from './components/CTASection';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <Helmet>
        <title>EduQuest Academy - Level Up Your Learning Adventure</title>
        <meta name="description" content="Transform your education into an epic quest! Earn XP, unlock achievements, and compete with friends while mastering subjects from Math to Science. Join 50K+ students on EduQuest Academy." />
        <meta name="keywords" content="gamified learning, educational platform, online learning, student engagement, interactive education, learning games" />
        <meta property="og:title" content="EduQuest Academy - Level Up Your Learning Adventure" />
        <meta property="og:description" content="Transform your education into an epic quest! Earn XP, unlock achievements, and compete with friends while mastering subjects." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/homepage-gamified-learning-platform" />
      </Helmet>
      
      
      
      <Header />
      
      {/* Regular Sections */}
      <HeroSection />
      <GradePortals />
      <InteractiveDemoWidget />
      <ValuePropositions />
      <StudentTestimonials />
      <LiveStatsCounter />
      <CTASection />
      {/* Footer */}
      <footer className="bg-text-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">E</span>
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-bold">EduQuest Academy</h3>
                  <p className="text-sm text-white/70">Level Up Your Learning</p>
                </div>
              </div>
              <p className="text-white/80 mb-4 max-w-md">
                Transforming education through gamification, making learning an adventure for students worldwide.
              </p>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-smooth cursor-pointer">
                  <span className="text-sm">f</span>
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-smooth cursor-pointer">
                  <span className="text-sm">t</span>
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-smooth cursor-pointer">
                  <span className="text-sm">in</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-poppins font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-primary transition-smooth">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">How It Works</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Success Stories</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Help Center</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-poppins font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-primary transition-smooth">Contact Us</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">Safety</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center">
            <p className="text-white/60">
              © {new Date()?.getFullYear()} EduQuest Academy. All rights reserved. Made with ❤️ for learners everywhere.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
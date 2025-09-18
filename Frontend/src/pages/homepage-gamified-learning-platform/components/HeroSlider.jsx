import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      image: '/assets/images/pic-01.png',
      title: 'Transform Learning into Adventure',
      subtitle: 'Earn XP, unlock achievements, and compete with friends while mastering every subject',
      cta: 'Start Your Quest',
      features: ['Personalized Learning Paths', 'Gamified Progress', 'Live Challenges']
    },
    {
      id: 2,
      image: '/assets/images/pic-02.png',
      title: 'Master Every Subject',
      subtitle: 'From Mathematics to Science, discover interactive lessons that make complex topics simple',
      cta: 'Explore Subjects',
      features: ['Interactive Lessons', 'Adaptive Learning', 'Real-time Feedback']
    },
    {
      id: 3,
      image: '/assets/images/pic-03.png',
      title: 'Compete & Collaborate',
      subtitle: 'Join leaderboards, participate in team challenges, and learn together with peers worldwide',
      cta: 'Join Competition',
      features: ['Global Leaderboards', 'Team Challenges', 'Peer Learning']
    },
    {
      id: 4,
      image: '/assets/images/pic-04.png',
      title: 'Track Your Progress',
      subtitle: 'Monitor your learning journey with detailed analytics and celebrate every milestone',
      cta: 'View Dashboard',
      features: ['Progress Analytics', 'Achievement Badges', 'Learning Insights']
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative h-screen overflow-hidden pt-36">
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.8 }}
              >
                <div className="text-white">
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-poppins font-bold mb-6 leading-tight">
                    {slides[currentSlide].title}
                  </h1>
                  <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
                    {slides[currentSlide].subtitle}
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-4 mb-8">
                    {slides[currentSlide].features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20"
                      >
                        <Icon name="Check" size={16} color="white" />
                        <span className="text-sm font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold shadow-elevated"
                    >
                      {slides[currentSlide].cta}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold"
                    >
                      Watch Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4 bg-black/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
          {/* Play/Pause */}
          <button
            onClick={togglePlayPause}
            className="text-white hover:text-primary transition-colors"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>

          {/* Dots */}
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-primary scale-125'
                    : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          {/* Arrow Controls */}
          <button
            onClick={prevSlide}
            className="text-white hover:text-primary transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            className="text-white hover:text-primary transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

    </section>
  );
};

export default HeroSlider;

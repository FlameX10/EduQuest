import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ValuePropositions = () => {
  const valueProps = [
    {
      title: "Learn Like Gaming",
      subtitle: "Progress bars, achievements, and rewards",
      description: "Transform your education into an epic adventure with XP points, level-ups, and unlockable content that makes every lesson feel like a game quest.",
      features: [
        { icon: "TrendingUp", text: "Progress tracking with visual bars" },
        { icon: "Award", text: "Achievement badges for milestones" },
        { icon: "Star", text: "XP points for every correct answer" },
        { icon: "Trophy", text: "Leaderboard rankings" }
      ],
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=500&h=400&fit=crop",
      gradient: "from-primary to-secondary",
      iconBg: "bg-primary/10",
      iconColor: "var(--color-primary)"
    },
    {
      title: "Your Personal Learning Mascot",
      subtitle: "AI-powered companion that grows with you",
      description: "Meet your customizable learning buddy who celebrates your wins, helps you through challenges, and evolves based on your learning style and preferences.",
      features: [
        { icon: "Heart", text: "Emotional support and encouragement" },
        { icon: "Lightbulb", text: "Personalized learning tips" },
        { icon: "Palette", text: "Customizable appearance" },
        { icon: "MessageCircle", text: "Interactive conversations" }
      ],
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&h=400&fit=crop",
      gradient: "from-secondary to-accent",
      iconBg: "bg-secondary/10",
      iconColor: "var(--color-secondary)"
    },
    {
      title: "Compete & Collaborate",
      subtitle: "Learn together, grow together",
      description: "Join a vibrant community of learners where you can compete in challenges, form study groups, and celebrate achievements with friends from around the world.",
      features: [
        { icon: "Users", text: "Study groups and peer learning" },
        { icon: "Zap", text: "Weekly challenges and competitions" },
        { icon: "Share2", text: "Share achievements socially" },
        { icon: "Crown", text: "Become a subject champion" }
      ],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop",
      gradient: "from-accent to-achievement",
      iconBg: "bg-accent/10",
      iconColor: "var(--color-accent)"
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-text-primary mb-4">
            Why Students Love EduQuest
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We've reimagined education by combining the best of gaming psychology with proven learning methodologies.
          </p>
        </motion.div>

        <div className="space-y-20">
          {valueProps?.map((prop, index) => (
            <motion.div
              key={prop?.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="space-y-6">
                  <div>
                    <div className={`inline-flex items-center justify-center w-16 h-16 ${prop?.iconBg} rounded-gaming mb-4`}>
                      <Icon name="Gamepad2" size={32} color={prop?.iconColor} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-poppins font-bold text-text-primary mb-2">
                      {prop?.title}
                    </h3>
                    <p className="text-lg text-primary font-accent font-medium mb-4">
                      {prop?.subtitle}
                    </p>
                    <p className="text-text-secondary text-lg leading-relaxed">
                      {prop?.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {prop?.features?.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * idx }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <Icon name={feature?.icon} size={16} color="var(--color-primary)" />
                        </div>
                        <span className="text-text-secondary font-medium">{feature?.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <button className={`bg-gradient-to-r ${prop?.gradient} text-white px-6 py-3 rounded-gaming font-medium shadow-soft hover:shadow-elevated transition-smooth`}>
                      Explore This Feature
                    </button>
                  </motion.div>
                </div>
              </div>

              {/* Visual */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <div className="relative overflow-hidden rounded-gaming shadow-elevated">
                    <Image
                      src={prop?.image}
                      alt={`${prop?.title} illustration`}
                      className="w-full h-80 object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${prop?.gradient} opacity-20`} />
                    
                    {/* Overlay Elements */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                      <div className="bg-white/90 backdrop-blur-sm rounded-gaming p-4 space-y-2">
                        {index === 0 && (
                          <>
                            <div className="flex items-center space-x-2">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-primary h-2 rounded-full w-3/4"></div>
                              </div>
                              <span className="text-sm font-medium text-primary">75%</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-text-secondary">Math Level 5</span>
                              <div className="flex items-center space-x-1">
                                <Icon name="Star" size={16} color="var(--color-achievement)" />
                                <span className="text-sm font-medium">+50 XP</span>
                              </div>
                            </div>
                          </>
                        )}
                        
                        {index === 1 && (
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                              <Icon name="Zap" size={20} color="white" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-text-primary">Great job on that problem!</p>
                              <p className="text-xs text-text-secondary">Let's try the next challenge together!</p>
                            </div>
                          </div>
                        )}
                        
                        {index === 2 && (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-text-primary">Weekly Challenge</span>
                              <span className="text-xs bg-primary text-white px-2 py-1 rounded-full">2 days left</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="flex -space-x-2">
                                <div className="w-6 h-6 bg-primary rounded-full border-2 border-white"></div>
                                <div className="w-6 h-6 bg-secondary rounded-full border-2 border-white"></div>
                                <div className="w-6 h-6 bg-accent rounded-full border-2 border-white"></div>
                              </div>
                              <span className="text-xs text-text-secondary">+247 participants</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, 0]
                    }}
                    transition={{ 
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute -top-4 -right-4 w-16 h-16 bg-achievement rounded-full flex items-center justify-center shadow-soft"
                  >
                    <Icon name="Trophy" size={24} color="var(--color-achievement-foreground)" />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuePropositions;
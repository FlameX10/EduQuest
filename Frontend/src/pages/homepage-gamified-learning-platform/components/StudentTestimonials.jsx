import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const StudentTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      grade: "9th Grade",
      subject: "Mathematics",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "C-",
      afterGrade: "A-",
      streak: 45,
      xpEarned: 3250,
      quote: "I used to hate math, but EduQuest made it feel like playing my favorite RPG. Now I actually look forward to solving equations!",
      achievement: "Math Wizard",
      timeUsing: "6 months"
    },
    {
      id: 2,
      name: "Marcus Johnson",
      grade: "11th Grade",
      subject: "Chemistry",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "D+",
      afterGrade: "B+",
      streak: 62,
      xpEarned: 4180,
      quote: "The mascot system is genius! My learning buddy celebrates every small win with me, which keeps me motivated even when chemistry gets tough.",
      achievement: "Element Master",
      timeUsing: "8 months"
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      grade: "7th Grade",
      subject: "English Literature",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "B-",
      afterGrade: "A+",
      streak: 89,
      xpEarned: 5670,
      quote: "Reading comprehension became so much easier when it felt like unlocking story chapters. I\'ve read 12 books this semester!",
      achievement: "Story Seeker",
      timeUsing: "1 year"
    },
    {
      id: 4,
      name: "Alex Kim",
      grade: "10th Grade",
      subject: "Physics",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "C",
      afterGrade: "A-",
      streak: 34,
      xpEarned: 2890,
      quote: "The leaderboard competitions pushed me to understand concepts deeper. Physics went from confusing to fascinating!",
      achievement: "Force Champion",
      timeUsing: "4 months"
    },
    {
      id: 5,
      name: "Zoe Williams",
      grade: "8th Grade",
      subject: "History",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "C+",
      afterGrade: "A",
      streak: 56,
      xpEarned: 3940,
      quote: "History timelines became adventure maps! I can remember dates and events so much better now. It\'s like time traveling!",
      achievement: "Time Explorer",
      timeUsing: "7 months"
    },
    {
      id: 6,
      name: "Jordan Taylor",
      grade: "12th Grade",
      subject: "Biology",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      beforeGrade: "B",
      afterGrade: "A+",
      streak: 78,
      xpEarned: 6120,
      quote: "Preparing for college became less stressful with EduQuest. The adaptive learning helped me master complex biology concepts at my own pace.",
      achievement: "Life Science Legend",
      timeUsing: "10 months"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-muted to-surface">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-text-primary mb-4">
            Real Students, Real Results
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            See how EduQuest has transformed learning experiences and academic performance for thousands of students.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials?.map((testimonial, index) => (
            <motion.div
              key={testimonial?.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-card border border-border rounded-gaming shadow-soft p-6 relative overflow-hidden group hover:shadow-elevated transition-smooth"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-smooth" />
              
              {/* Header */}
              <div className="flex items-center space-x-4 mb-4 relative z-10">
                <div className="relative">
                  <Image
                    src={testimonial?.avatar}
                    alt={`${testimonial?.name} profile`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-achievement rounded-full flex items-center justify-center border-2 border-white">
                    <Icon name="Star" size={12} color="var(--color-achievement-foreground)" />
                  </div>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-text-primary">{testimonial?.name}</h3>
                  <p className="text-sm text-text-secondary">{testimonial?.grade} • {testimonial?.subject}</p>
                  <p className="text-xs text-primary font-medium">{testimonial?.timeUsing} with EduQuest</p>
                </div>
              </div>

              {/* Grade Improvement */}
              <div className="bg-gradient-to-r from-error/10 to-success/10 rounded-gaming p-4 mb-4 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-error mb-1">{testimonial?.beforeGrade}</div>
                    <div className="text-xs text-text-secondary">Before</div>
                  </div>
                  <div className="flex-1 mx-4">
                    <Icon name="ArrowRight" size={24} color="var(--color-primary)" className="mx-auto" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success mb-1">{testimonial?.afterGrade}</div>
                    <div className="text-xs text-text-secondary">After</div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                <div className="bg-primary/10 rounded-gaming p-3 text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <Icon name="Flame" size={16} color="var(--color-achievement)" />
                    <span className="text-lg font-bold text-achievement-foreground">{testimonial?.streak}</span>
                  </div>
                  <div className="text-xs text-text-secondary">Day Streak</div>
                </div>
                <div className="bg-secondary/10 rounded-gaming p-3 text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    <Icon name="Zap" size={16} color="var(--color-primary)" />
                    <span className="text-lg font-bold text-primary">{testimonial?.xpEarned?.toLocaleString()}</span>
                  </div>
                  <div className="text-xs text-text-secondary">XP Earned</div>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="flex items-center space-x-2 mb-4 relative z-10">
                <div className="w-8 h-8 bg-achievement rounded-full flex items-center justify-center">
                  <Icon name="Award" size={16} color="var(--color-achievement-foreground)" />
                </div>
                <span className="text-sm font-medium text-achievement-foreground">{testimonial?.achievement}</span>
              </div>

              {/* Quote */}
              <blockquote className="text-text-secondary italic leading-relaxed relative z-10">
                "{testimonial?.quote}"
              </blockquote>

              {/* Quote Icon */}
              <div className="absolute bottom-4 right-4 opacity-10">
                <Icon name="Quote" size={32} color="var(--color-primary)" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-gaming p-8 border border-primary/20">
            <h3 className="text-2xl font-poppins font-bold text-text-primary mb-4">
              Ready to Transform Your Learning Journey?
            </h3>
            <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
              Join thousands of students who have already discovered the joy of gamified learning. Your academic adventure awaits!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-gaming font-medium shadow-soft hover:shadow-elevated transition-smooth"
              >
                Start Your Quest Today
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-surface border border-border text-text-primary px-8 py-3 rounded-gaming font-medium hover:bg-muted transition-smooth"
              >
                See More Success Stories
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StudentTestimonials;
import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SuccessStories = () => {
  const stories = [
    {
      id: 1,
      student: "Emma Rodriguez",
      grade: 7,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8c0?w=100&h=100&fit=crop&crop=face",
      improvement: "Math grade: C+ → A-",
      streak: 89,
      quote: "The interactive lessons made algebra click for me! I went from struggling with basic equations to solving complex problems confidently.",
      achievement: "Math Wizard Badge",
      timeframe: "3 months",
      subjects: ["Algebra", "Geometry"],
      xpGained: 2450
    },
    {
      id: 2,
      student: "Marcus Johnson",
      grade: 10,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      improvement: "Overall GPA: 2.8 → 3.6",
      streak: 124,
      quote: "The study groups and peer challenges motivated me to stay consistent. Now I\'m actually excited about learning!",
      achievement: "Consistency Champion",
      timeframe: "5 months",
      subjects: ["Chemistry", "Literature", "History"],
      xpGained: 4200
    },
    {
      id: 3,
      student: "Sophia Chen",
      grade: 12,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      improvement: "SAT Score: 1180 → 1420",
      streak: 156,
      quote: "The college prep features and practice tests were game-changers. I got into my dream university with a scholarship!",
      achievement: "College Ready Scholar",
      timeframe: "8 months",
      subjects: ["SAT Prep", "Calculus", "AP Literature"],
      xpGained: 6800
    },
    {
      id: 4,
      student: "David Park",
      grade: 8,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      improvement: "Science grade: B- → A+",
      streak: 67,
      quote: "The virtual labs and experiments made science come alive. I\'m now considering a career in biotechnology!",
      achievement: "Science Explorer",
      timeframe: "4 months",
      subjects: ["Biology", "Chemistry", "Physics"],
      xpGained: 3100
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center space-x-2 bg-achievement/10 text-achievement px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="TrendingUp" size={16} />
            <span>Student Success Stories</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            Real Students, Real Results
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how EduQuest Academy has transformed learning experiences and academic outcomes for students across all grade levels.
          </p>
        </motion.div>

        {/* Success Stories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {stories?.map((story) => (
            <motion.div
              key={story?.id}
              variants={cardVariants}
              className="bg-white rounded-2xl p-6 shadow-soft border border-gray-200 hover:shadow-md transition-shadow"
            >
              {/* Student Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-gray-200">
                      <Image 
                        src={story?.avatar} 
                        alt={story?.student}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{story?.grade}</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{story?.student}</h3>
                    <p className="text-sm text-gray-600">Grade {story?.grade} Student</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Icon name="Flame" size={14} color="var(--color-achievement)" />
                      <span className="text-xs text-achievement font-medium">{story?.streak} day streak</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-primary">{story?.improvement}</div>
                  <div className="text-xs text-gray-500">in {story?.timeframe}</div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 italic mb-4 leading-relaxed">
                "{story?.quote}"
              </blockquote>

              {/* Achievement Badge */}
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-achievement/10 rounded-lg flex items-center justify-center">
                  <Icon name="Award" size={16} color="var(--color-achievement)" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{story?.achievement}</div>
                  <div className="text-xs text-gray-500">Latest Achievement</div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-lg font-bold text-secondary">{story?.subjects?.length}</div>
                  <div className="text-xs text-gray-500">Subjects</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">{story?.xpGained?.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">XP Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-achievement">{story?.streak}</div>
                  <div className="text-xs text-gray-500">Day Streak</div>
                </div>
              </div>

              {/* Subject Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {story?.subjects?.map((subject, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Ready to Write Your Success Story?</h3>
            <p className="text-gray-600 mb-4">Join thousands of students who have transformed their learning journey with EduQuest Academy.</p>
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} color="var(--color-primary)" />
                <span>25,000+ Active Students</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} color="var(--color-secondary)" />
                <span>Average 2.3 Grade Improvement</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={16} color="var(--color-achievement)" />
                <span>4.9/5 Student Rating</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SuccessStories;
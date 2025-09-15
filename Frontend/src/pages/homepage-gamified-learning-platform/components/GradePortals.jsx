import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const GradePortals = () => {
  const gradePortals = [
    {
      grade: "6th Grade",
      level: "Beginner Explorer",
      subjects: ["Basic Math", "Earth Science", "Reading"],
      color: "from-green-400 to-green-600",
      icon: "Seedling",
      students: "12.5K",
      bgImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop"
    },
    {
      grade: "7th Grade",
      level: "Knowledge Seeker",
      subjects: ["Pre-Algebra", "Life Science", "Literature"],
      color: "from-blue-400 to-blue-600",
      icon: "BookOpen",
      students: "11.8K",
      bgImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
    },
    {
      grade: "8th Grade",
      level: "Skill Builder",
      subjects: ["Algebra I", "Physical Science", "Writing"],
      color: "from-purple-400 to-purple-600",
      icon: "Wrench",
      students: "10.9K",
      bgImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop"
    },
    {
      grade: "9th Grade",
      level: "Academic Warrior",
      subjects: ["Geometry", "Biology", "World History"],
      color: "from-orange-400 to-orange-600",
      icon: "Sword",
      students: "15.2K",
      bgImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop"
    },
    {
      grade: "10th Grade",
      level: "Knowledge Champion",
      subjects: ["Algebra II", "Chemistry", "Literature"],
      color: "from-red-400 to-red-600",
      icon: "Crown",
      students: "14.7K",
      bgImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=300&fit=crop"
    },
    {
      grade: "11th Grade",
      level: "Master Scholar",
      subjects: ["Pre-Calculus", "Physics", "US History"],
      color: "from-indigo-400 to-indigo-600",
      icon: "GraduationCap",
      students: "13.1K",
      bgImage: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop"
    },
    {
      grade: "12th Grade",
      level: "Elite Graduate",
      subjects: ["Calculus", "Advanced Sciences", "College Prep"],
      color: "from-yellow-400 to-yellow-600",
      icon: "Trophy",
      students: "12.3K",
      bgImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=400&h=300&fit=crop"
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
            Choose Your Learning World
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Each grade is a unique adventure with tailored content, challenges, and rewards designed for your level.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {gradePortals?.map((portal, index) => (
            <motion.div
              key={portal?.grade}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <Link to="/grade-selection-gateway-learning-world-portal">
                <div className="relative bg-card rounded-gaming border border-border shadow-soft overflow-hidden transition-smooth hover:shadow-elevated">
                  {/* Background Image */}
                  <div className="relative h-32 overflow-hidden">
                    <Image
                      src={portal?.bgImage}
                      alt={`${portal?.grade} learning environment`}
                      className="w-full h-full object-cover transition-smooth group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${portal?.color} opacity-80`} />
                    
                    {/* Grade Icon */}
                    <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Icon name={portal?.icon} size={20} color="white" />
                    </div>

                    {/* Student Count */}
                    <div className="absolute bottom-4 left-4 bg-black/20 backdrop-blur-sm rounded-full px-3 py-1">
                      <span className="text-xs text-white font-medium">{portal?.students} students</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-poppins font-bold text-text-primary mb-2">
                      {portal?.grade}
                    </h3>
                    <p className="text-sm text-primary font-accent font-medium mb-3">
                      {portal?.level}
                    </p>

                    {/* Subjects */}
                    <div className="space-y-2 mb-4">
                      {portal?.subjects?.map((subject, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span className="text-sm text-text-secondary">{subject}</span>
                        </div>
                      ))}
                    </div>

                    {/* Enter Button */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">Ready to explore?</span>
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-smooth">
                        <Icon name="ArrowRight" size={16} />
                      </div>
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-text-secondary mb-6">
            Not sure which grade to choose? Take our quick assessment!
          </p>
          <Link to="/grade-selection-gateway-learning-world-portal">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-secondary text-secondary-foreground px-6 py-3 rounded-gaming font-medium transition-smooth hover:shadow-soft"
            >
              Find My Perfect Level
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GradePortals;
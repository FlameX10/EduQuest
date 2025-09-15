import React, { useState } from 'react';

import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const GradeCard = ({ grade, isSelected, onSelect, onPreview }) => {
  const [isHovered, setIsHovered] = useState(false);

  const gradeData = {
    6: {
      title: "Grade 6 - Explorer\'s Realm",
      subtitle: "Begin Your Adventure",
      theme: "from-green-400 to-blue-500",
      bgColor: "bg-gradient-to-br from-green-50 to-blue-50",
      borderColor: "border-green-200",
      icon: "Compass",
      mascot: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=face",
      description: "Start your learning journey with foundational concepts in a fun, engaging environment.",
      subjects: ["Basic Math", "Science Exploration", "Reading Adventures", "Social Studies"],
      difficulty: "Beginner Friendly",
      students: "2,847 explorers",
      highlights: ["Interactive animations", "Simple quests", "Colorful rewards"]
    },
    7: {
      title: "Grade 7 - Adventurer\'s Domain",
      subtitle: "Level Up Your Skills",
      theme: "from-purple-400 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      borderColor: "border-purple-200",
      icon: "Map",
      mascot: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      description: "Build upon your foundation with more challenging concepts and creative problem-solving.",
      subjects: ["Pre-Algebra", "Life Science", "Literature", "World Geography"],
      difficulty: "Intermediate",
      students: "3,156 adventurers",
      highlights: ["Team challenges", "Creative projects", "Skill badges"]
    },
    8: {
      title: "Grade 8 - Scholar\'s Territory",
      subtitle: "Master New Challenges",
      theme: "from-orange-400 to-red-500",
      bgColor: "bg-gradient-to-br from-orange-50 to-red-50",
      borderColor: "border-orange-200",
      icon: "BookOpen",
      mascot: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8c0?w=400&h=400&fit=crop&crop=face",
      description: "Prepare for high school with advanced middle school concepts and critical thinking skills.",
      subjects: ["Algebra I", "Physical Science", "Advanced Reading", "American History"],
      difficulty: "Advanced",
      students: "2,934 scholars",
      highlights: ["Research projects", "Peer collaboration", "Achievement streaks"]
    },
    9: {
      title: "Grade 9 - Freshman Academy",
      subtitle: "High School Begins",
      theme: "from-blue-500 to-indigo-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50",
      borderColor: "border-blue-200",
      icon: "GraduationCap",
      mascot: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      description: "Enter high school with confidence through comprehensive freshman-level curriculum.",
      subjects: ["Algebra I/II", "Biology", "English I", "World History"],
      difficulty: "High School Entry",
      students: "4,521 freshmen",
      highlights: ["Study groups", "Advanced analytics", "College prep focus"]
    },
    10: {
      title: "Grade 10 - Sophomore Summit",
      subtitle: "Climb Higher",
      theme: "from-teal-500 to-cyan-600",
      bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50",
      borderColor: "border-teal-200",
      icon: "TrendingUp",
      mascot: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      description: "Build momentum with sophomore-level challenges and specialized subject exploration.",
      subjects: ["Geometry", "Chemistry", "English II", "Modern History"],
      difficulty: "Intermediate High School",
      students: "3,892 sophomores",
      highlights: ["Specialized tracks", "Mentorship programs", "Leadership opportunities"]
    },
    11: {
      title: "Grade 11 - Junior Junction",
      subtitle: "Prepare for Success",
      theme: "from-violet-500 to-purple-600",
      bgColor: "bg-gradient-to-br from-violet-50 to-purple-50",
      borderColor: "border-violet-200",
      icon: "Target",
      mascot: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      description: "Master junior-level concepts while preparing for college entrance exams and applications.",
      subjects: ["Algebra II/Pre-Calc", "Physics", "English III", "AP Prep"],
      difficulty: "Advanced High School",
      students: "3,247 juniors",
      highlights: ["SAT/ACT prep", "College counseling", "Advanced placement"]
    },
    12: {
      title: "Grade 12 - Senior Sanctuary",
      subtitle: "Crown Your Achievement",
      theme: "from-amber-500 to-orange-600",
      bgColor: "bg-gradient-to-br from-amber-50 to-orange-50",
      borderColor: "border-amber-200",
      icon: "Crown",
      mascot: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      description: "Complete your high school journey with senior-level mastery and college readiness.",
      subjects: ["Calculus", "Advanced Sciences", "English IV", "College Prep"],
      difficulty: "College Ready",
      students: "2,156 seniors",
      highlights: ["College applications", "Scholarship prep", "Career guidance"]
    }
  };

  const data = gradeData?.[grade];

  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
        isSelected 
          ? `${data?.borderColor} shadow-lg scale-105` 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      } ${data?.bgColor}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => onSelect(grade)}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent"></div>
      </div>
      {/* Header Section */}
      <div className={`relative p-6 bg-gradient-to-r ${data?.theme} text-white`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
              <Icon name={data?.icon} size={24} color="white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{data?.title}</h3>
              <p className="text-white/80 text-sm">{data?.subtitle}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">Grade {grade}</div>
            <div className="text-white/80 text-xs">{data?.students}</div>
          </div>
        </div>

        {/* Mascot */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-white/30">
            <Image 
              src={data?.mascot} 
              alt={`Grade ${grade} mascot`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      {/* Content Section */}
      <div className="p-6">
        <p className="text-gray-700 text-sm mb-4 leading-relaxed">
          {data?.description}
        </p>

        {/* Difficulty Badge */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={16} color="var(--color-text-secondary)" />
            <span className="text-sm font-medium text-gray-600">{data?.difficulty}</span>
          </div>
          {isSelected && (
            <div className="flex items-center space-x-1 text-primary">
              <Icon name="CheckCircle" size={16} />
              <span className="text-sm font-medium">Selected</span>
            </div>
          )}
        </div>

        {/* Subjects Preview */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-800 mb-2">Core Subjects:</h4>
          <div className="grid grid-cols-2 gap-2">
            {data?.subjects?.map((subject, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-xs text-gray-600">{subject}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Highlights */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4"
          >
            <h4 className="text-sm font-semibold text-gray-800 mb-2">Special Features:</h4>
            <div className="space-y-1">
              {data?.highlights?.map((highlight, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Star" size={12} color="var(--color-achievement)" />
                  <span className="text-xs text-gray-600">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant={isSelected ? "default" : "outline"}
            size="sm"
            className="flex-1"
            iconName={isSelected ? "CheckCircle" : "Play"}
            iconPosition="left"
            onClick={(e) => {
              e?.stopPropagation();
              onSelect(grade);
            }}
          >
            {isSelected ? "Selected" : "Choose Grade"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Eye"
            onClick={(e) => {
              e?.stopPropagation();
              onPreview(grade);
            }}
          >
            Preview
          </Button>
        </div>
      </div>
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-4 right-4">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
            <Icon name="Check" size={16} color="white" />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default GradeCard;
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PreviewModal = ({ isOpen, onClose, grade, onSelectGrade }) => {
  if (!grade) return null;

  const gradeData = {
    6: {
      title: "Grade 6 - Explorer\'s Realm",
      theme: "from-green-400 to-blue-500",
      icon: "Compass",
      mascot: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Math Adventure",
          title: "Fraction Pirates",
          description: "Help Captain Fraction divide treasure among his crew using fractions and decimals.",
          difficulty: "Beginner",
          duration: "15 min",
          xp: 50
        },
        {
          subject: "Science Quest",
          title: "Ecosystem Explorers",
          description: "Discover how plants and animals interact in different habitats around the world.",
          difficulty: "Easy",
          duration: "20 min",
          xp: 75
        }
      ],
      curriculum: [
        "Number Operations & Fractions",
        "Basic Geometry & Measurement",
        "Introduction to Algebra",
        "Data Analysis & Probability",
        "Earth & Space Science",
        "Life Science Basics"
      ],
      testimonial: {
        student: "Emma Rodriguez",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8c0?w=100&h=100&fit=crop&crop=face",
        quote: "The animations make math so much easier to understand! I actually look forward to doing my homework now.",
        streak: 45
      }
    },
    7: {
      title: "Grade 7 - Adventurer\'s Domain",
      theme: "from-purple-400 to-pink-500",
      icon: "Map",
      mascot: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Algebra Quest",
          title: "Variable Mysteries",
          description: "Solve algebraic equations to unlock ancient secrets and discover hidden treasures.",
          difficulty: "Intermediate",
          duration: "25 min",
          xp: 100
        },
        {
          subject: "Literature Journey",
          title: "Character Analysis Challenge",
          description: "Dive deep into character motivations and themes in classic and modern literature.",
          difficulty: "Intermediate",
          duration: "30 min",
          xp: 125
        }
      ],
      curriculum: [
        "Pre-Algebra & Equations",
        "Geometry & Spatial Reasoning",
        "Proportional Relationships",
        "Statistics & Probability",
        "Life Science & Genetics",
        "Physical Science Intro"
      ],
      testimonial: {
        student: "Marcus Johnson",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        quote: "The team challenges are awesome! Working with classmates online makes learning feel like gaming.",
        streak: 62
      }
    },
    8: {
      title: "Grade 8 - Scholar\'s Territory",
      theme: "from-orange-400 to-red-500",
      icon: "BookOpen",
      mascot: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8c0?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Advanced Math",
          title: "Function Foundations",
          description: "Master linear and nonlinear functions through interactive graphing adventures.",
          difficulty: "Advanced",
          duration: "35 min",
          xp: 150
        },
        {
          subject: "History Detective",
          title: "Revolutionary Investigations",
          description: "Analyze primary sources to understand the causes and effects of historical events.",
          difficulty: "Advanced",
          duration: "40 min",
          xp: 175
        }
      ],
      curriculum: [
        "Algebra I Foundations",
        "Advanced Geometry",
        "Functions & Relationships",
        "Scientific Method",
        "Chemistry Basics",
        "American History"
      ],
      testimonial: {
        student: "Sophia Chen",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        quote: "The research projects help me think like a real scientist. I\'m already planning my high school courses!",
        streak: 78
      }
    },
    9: {
      title: "Grade 9 - Freshman Academy",
      theme: "from-blue-500 to-indigo-600",
      icon: "GraduationCap",
      mascot: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Algebra Mastery",
          title: "Systems of Equations",
          description: "Solve complex real-world problems using multiple equations and variables.",
          difficulty: "High School",
          duration: "45 min",
          xp: 200
        },
        {
          subject: "Biology Lab",
          title: "Cell Structure Explorer",
          description: "Use virtual microscopes to examine cellular components and understand life processes.",
          difficulty: "High School",
          duration: "50 min",
          xp: 225
        }
      ],
      curriculum: [
        "Algebra I & II",
        "Geometry Proofs",
        "Biology & Life Sciences",
        "English Literature I",
        "World History & Geography",
        "Physical Science"
      ],
      testimonial: {
        student: "David Park",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
        quote: "The college prep features are incredible. I feel confident about my SAT prep and course planning.",
        streak: 95
      }
    },
    10: {
      title: "Grade 10 - Sophomore Summit",
      theme: "from-teal-500 to-cyan-600",
      icon: "TrendingUp",
      mascot: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Chemistry Lab",
          title: "Molecular Interactions",
          description: "Explore chemical bonding and reactions through interactive 3D molecular models.",
          difficulty: "Intermediate HS",
          duration: "50 min",
          xp: 250
        },
        {
          subject: "Literature Analysis",
          title: "Thematic Exploration",
          description: "Analyze complex themes and literary devices in contemporary and classic works.",
          difficulty: "Intermediate HS",
          duration: "45 min",
          xp: 225
        }
      ],
      curriculum: [
        "Geometry & Trigonometry",
        "Chemistry Fundamentals",
        "English Literature II",
        "Modern World History",
        "Environmental Science",
        "Statistics Introduction"
      ],
      testimonial: {
        student: "Isabella Martinez",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616c9c0e8c0?w=100&h=100&fit=crop&crop=face",
        quote: "The specialized tracks let me focus on my interests while staying well-rounded. Perfect for college prep!",
        streak: 112
      }
    },
    11: {
      title: "Grade 11 - Junior Junction",
      theme: "from-violet-500 to-purple-600",
      icon: "Target",
      mascot: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Pre-Calculus",
          title: "Advanced Functions",
          description: "Master polynomial, exponential, and logarithmic functions for calculus readiness.",
          difficulty: "Advanced HS",
          duration: "55 min",
          xp: 300
        },
        {
          subject: "Physics Lab",
          title: "Motion & Forces",
          description: "Apply Newton\'s laws through virtual experiments and real-world problem solving.",
          difficulty: "Advanced HS",
          duration: "60 min",
          xp: 325
        }
      ],
      curriculum: [
        "Pre-Calculus & Trigonometry",
        "Physics Fundamentals",
        "English Literature III",
        "AP Course Preparation",
        "Advanced Chemistry",
        "US History & Government"
      ],
      testimonial: {
        student: "Alex Thompson",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        quote: "The SAT prep integration is seamless. My scores improved dramatically while learning regular coursework.",
        streak: 134
      }
    },
    12: {
      title: "Grade 12 - Senior Sanctuary",
      theme: "from-amber-500 to-orange-600",
      icon: "Crown",
      mascot: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
      sampleLessons: [
        {
          subject: "Calculus Mastery",
          title: "Derivatives & Applications",
          description: "Apply calculus concepts to solve complex real-world optimization problems.",
          difficulty: "College Ready",
          duration: "60 min",
          xp: 400
        },
        {
          subject: "Advanced Literature",
          title: "Critical Analysis",
          description: "Develop college-level analytical writing and critical thinking skills.",
          difficulty: "College Ready",
          duration: "55 min",
          xp: 375
        }
      ],
      curriculum: [
        "Calculus AB/BC",
        "Advanced Placement Courses",
        "English Literature IV",
        "College Application Support",
        "Advanced Sciences",
        "Economics & Government"
      ],
      testimonial: {
        student: "Maya Patel",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
        quote: "The college counseling features helped me get into my dream school. The scholarship prep was invaluable!",
        streak: 156
      }
    }
  };

  const data = gradeData?.[grade];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className={`relative p-6 bg-gradient-to-r ${data?.theme} text-white`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Icon name={data?.icon} size={32} color="white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{data?.title}</h2>
                    <p className="text-white/80">Detailed Preview & Curriculum</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-white hover:bg-white/20"
                >
                  <Icon name="X" size={24} />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Sample Lessons */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                      <Icon name="Play" size={20} color="var(--color-primary)" />
                      <span>Sample Lessons</span>
                    </h3>
                    <div className="space-y-4">
                      {data?.sampleLessons?.map((lesson, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <div className="text-sm font-medium text-primary mb-1">{lesson?.subject}</div>
                              <h4 className="font-semibold text-gray-800">{lesson?.title}</h4>
                            </div>
                            <div className="text-right text-sm text-gray-500">
                              <div>{lesson?.duration}</div>
                              <div className="flex items-center space-x-1 text-achievement">
                                <Icon name="Star" size={12} />
                                <span>{lesson?.xp} XP</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{lesson?.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                              {lesson?.difficulty}
                            </span>
                            <Button variant="outline" size="sm" iconName="Play" iconPosition="left">
                              Try Lesson
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Curriculum Overview */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
                      <Icon name="BookOpen" size={20} color="var(--color-secondary)" />
                      <span>Full Curriculum</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data?.curriculum?.map((subject, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-2 h-2 bg-secondary rounded-full"></div>
                          <span className="text-sm font-medium text-gray-700">{subject}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Mascot & Stats */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <Image 
                        src={data?.mascot} 
                        alt={`Grade ${grade} mascot`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">Your Learning Companion</h4>
                    <p className="text-gray-600 text-sm mb-4">
                      Meet your grade-specific mascot who will guide you through every lesson and celebrate your achievements!
                    </p>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">24/7</div>
                        <div className="text-xs text-gray-500">Support</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-secondary">100+</div>
                        <div className="text-xs text-gray-500">Lessons</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-achievement">50+</div>
                        <div className="text-xs text-gray-500">Badges</div>
                      </div>
                    </div>
                  </div>

                  {/* Student Testimonial */}
                  <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
                      <Icon name="MessageCircle" size={18} color="var(--color-accent)" />
                      <span>Student Success Story</span>
                    </h3>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200">
                        <Image 
                          src={data?.testimonial?.avatar} 
                          alt={data?.testimonial?.student}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h5 className="font-semibold text-gray-800">{data?.testimonial?.student}</h5>
                          <div className="flex items-center space-x-1 text-achievement">
                            <Icon name="Flame" size={14} />
                            <span className="text-sm">{data?.testimonial?.streak} days</span>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm italic">"{data?.testimonial?.quote}"</p>
                      </div>
                    </div>
                  </div>

                  {/* Features Highlight */}
                  <div className="bg-primary/5 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Grade-Specific Features</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Icon name="Zap" size={16} color="var(--color-primary)" />
                        <span className="text-sm text-gray-700">Adaptive difficulty based on performance</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Users" size={16} color="var(--color-secondary)" />
                        <span className="text-sm text-gray-700">Peer collaboration and study groups</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="Trophy" size={16} color="var(--color-achievement)" />
                        <span className="text-sm text-gray-700">Achievement system with rewards</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Icon name="BarChart3" size={16} color="var(--color-accent)" />
                        <span className="text-sm text-gray-700">Detailed progress analytics</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Ready to start your Grade {grade} adventure?
                </div>
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={onClose}>
                    Keep Browsing
                  </Button>
                  <Button 
                    variant="default" 
                    iconName="ArrowRight" 
                    iconPosition="right"
                    onClick={() => {
                      onSelectGrade(grade);
                      onClose();
                    }}
                  >
                    Choose Grade {grade}
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PreviewModal;
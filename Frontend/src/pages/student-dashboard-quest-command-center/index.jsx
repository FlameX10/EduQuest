import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import MascotGreeting from './components/MascotGreeting';
import SubjectProgress from './components/SubjectProgress';
import ActiveQuests from './components/ActiveQuests';
import AchievementShowcase from './components/AchievementShowcase';
import WeeklyChallenges from './components/WeeklyChallenges';
import MascotSidebar from './components/MascotSidebar';
import FriendActivity from './components/FriendActivity';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const StudentDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Mock data for student dashboard
  const studentData = {
    name: "Alex Chen",
    streakCount: 7,
    totalXP: 1250,
    level: 8,
    nextLevelXP: 1500
  };

  const subjectData = [
    {
      name: "Mathematics",
      level: 12,
      progress: 78,
      xp: 2340,
      weeklyXp: 180,
      nextMilestone: 160,
      lessonsCompleted: 24,
      timeSpent: 8.5,
      badges: 5
    },
    {
      name: "Science",
      level: 10,
      progress: 65,
      xp: 1890,
      weeklyXp: 120,
      nextMilestone: 210,
      lessonsCompleted: 18,
      timeSpent: 6.2,
      badges: 3
    },
    {
      name: "English",
      level: 9,
      progress: 82,
      xp: 1650,
      weeklyXp: 95,
      nextMilestone: 150,
      lessonsCompleted: 21,
      timeSpent: 7.1,
      badges: 4
    },
    {
      name: "History",
      level: 8,
      progress: 45,
      xp: 1200,
      weeklyXp: 75,
      nextMilestone: 300,
      lessonsCompleted: 12,
      timeSpent: 4.8,
      badges: 2
    }
  ];

  const activeQuests = [
    {
      id: 1,
      title: "Quadratic Equations Mastery",
      subject: "Mathematics",
      chapter: "Algebra II",
      progress: 65,
      estimatedTime: 25,
      difficulty: "Intermediate",
      xpReward: 150,
      thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop",
      description: "Master the art of solving quadratic equations using various methods including factoring, completing the square, and the quadratic formula."
    },
    {
      id: 2,
      title: "Photosynthesis Deep Dive",
      subject: "Science",
      chapter: "Plant Biology",
      progress: 30,
      estimatedTime: 35,
      difficulty: "Advanced",
      xpReward: 200,
      thumbnail: "https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=400&h=300&fit=crop",
      description: "Explore the intricate process of photosynthesis and understand how plants convert light energy into chemical energy."
    },
    {
      id: 3,
      title: "Shakespeare\'s Literary Devices",
      subject: "English",
      chapter: "Literature Analysis",
      progress: 85,
      estimatedTime: 20,
      difficulty: "Intermediate",
      xpReward: 120,
      thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
      description: "Analyze the literary devices used in Shakespeare\'s works and understand their impact on meaning and reader experience."
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Week Warrior",
      category: "Streak",
      rarity: "Rare",
      dateEarned: "2025-01-10",
      description: "Maintained a 7-day learning streak",
      criteria: "Complete lessons for 7 consecutive days",
      xpReward: 100,
      isNew: true
    },
    {
      id: 2,
      title: "Math Master",
      category: "Subject",
      rarity: "Epic",
      dateEarned: "2025-01-08",
      description: "Completed 25 math lessons with 90%+ accuracy",
      criteria: "Complete 25 math lessons with high accuracy",
      xpReward: 250,
      isNew: true
    },
    {
      id: 3,
      title: "Quiz Champion",
      category: "Assessment",
      rarity: "Legendary",
      dateEarned: "2025-01-05",
      description: "Scored perfect on 5 consecutive quizzes",
      criteria: "Achieve 100% on 5 consecutive quizzes",
      xpReward: 500,
      isNew: false
    },
    {
      id: 4,
      title: "Early Bird",
      category: "Habit",
      rarity: "Common",
      dateEarned: "2025-01-03",
      description: "Completed morning lessons for 5 days",
      criteria: "Complete lessons before 9 AM for 5 days",
      xpReward: 50,
      isNew: false
    }
  ];

  const weeklyChallenges = [
    {
      id: 1,
      title: "XP Collector",
      description: "Earn 500 XP this week",
      type: "xp",
      current: 320,
      target: 500,
      unit: "XP",
      progress: 64,
      reward: "Golden Badge",
      endDate: "2025-01-19T23:59:59",
      participants: 1247
    },
    {
      id: 2,
      title: "Streak Keeper",
      description: "Maintain your daily streak",
      type: "streak",
      current: 7,
      target: 7,
      unit: "days",
      progress: 100,
      reward: "Flame Crown",
      endDate: "2025-01-19T23:59:59",
      participants: 892
    },
    {
      id: 3,
      title: "Quiz Master",
      description: "Complete 10 quizzes with 80%+ score",
      type: "quiz",
      current: 6,
      target: 10,
      unit: "quizzes",
      progress: 60,
      reward: "Brain Badge",
      endDate: "2025-01-19T23:59:59",
      participants: 654
    }
  ];

  const studentPerformance = {
    recentQuizScore: 87,
    streakDays: 7,
    weeklyStudyTime: 12.5
  };

  const upcomingAssignments = [
    {
      id: 1,
      title: "Algebra Quiz",
      subject: "Mathematics",
      dueDate: "2025-01-13T23:59:59"
    },
    {
      id: 2,
      title: "Science Lab Report",
      subject: "Science",
      dueDate: "2025-01-15T23:59:59"
    },
    {
      id: 3,
      title: "Essay: Romeo & Juliet",
      subject: "English",
      dueDate: "2025-01-18T23:59:59"
    },
    {
      id: 4,
      title: "History Timeline Project",
      subject: "History",
      dueDate: "2025-01-20T23:59:59"
    }
  ];

  const helpResources = [
    {
      id: 1,
      title: "Video Tutorials",
      icon: "Play"
    },
    {
      id: 2,
      title: "Live Chat Support",
      icon: "MessageCircle"
    },
    {
      id: 3,
      title: "Study Guides",
      icon: "BookOpen"
    },
    {
      id: 4,
      title: "Practice Tests",
      icon: "FileText"
    }
  ];

  const friendActivities = [
    {
      id: 1,
      friendName: "Sarah Johnson",
      friendAvatar: "https://randomuser.me/api/portraits/women/32.jpg",
      type: "achievement",
      description: "earned the \'Science Genius\' badge!",
      timestamp: new Date(Date.now() - 300000),
      details: {
        subject: "Chemistry",
        xp: 200
      },
      likes: 12
    },
    {
      id: 2,
      friendName: "Mike Rodriguez",
      friendAvatar: "https://randomuser.me/api/portraits/men/45.jpg",
      type: "level_up",
      description: "leveled up in Mathematics!",
      timestamp: new Date(Date.now() - 900000),
      details: {
        level: 15,
        xp: 150
      },
      likes: 8
    },
    {
      id: 3,
      friendName: "Emma Wilson",
      friendAvatar: "https://randomuser.me/api/portraits/women/68.jpg",
      type: "streak",
      description: "reached a 14-day streak!",
      timestamp: new Date(Date.now() - 1800000),
      details: {
        xp: 100
      },
      likes: 15
    },
    {
      id: 4,
      friendName: "David Kim",
      friendAvatar: "https://randomuser.me/api/portraits/men/22.jpg",
      type: "quiz_complete",
      description: "aced the Physics quiz with 98%!",
      timestamp: new Date(Date.now() - 3600000),
      details: {
        subject: "Physics",
        xp: 120
      },
      likes: 6
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <MascotGreeting 
              studentName={studentData?.name} 
              streakCount={studentData?.streakCount} 
            />
          </motion.div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Subject Progress */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <SubjectProgress subjects={subjectData} />
              </motion.div>

              {/* Active Quests */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <ActiveQuests quests={activeQuests} />
              </motion.div>

              {/* Achievements & Challenges Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <AchievementShowcase achievements={achievements} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <WeeklyChallenges challenges={weeklyChallenges} />
                </motion.div>
              </div>

              {/* Friend Activity - Mobile */}
              <div className="lg:hidden">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  <FriendActivity activities={friendActivities} />
                </motion.div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <MascotSidebar 
                  studentPerformance={studentPerformance}
                  upcomingAssignments={upcomingAssignments}
                  helpResources={helpResources}
                />
              </motion.div>

              {/* Friend Activity - Desktop */}
              <div className="hidden lg:block">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <FriendActivity activities={friendActivities} />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Quick Actions Bar - Mobile */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-border p-4 z-40">
            <div className="flex items-center justify-around max-w-md mx-auto">
              <Link to="/interactive-lesson-player-learning-adventure">
                <Button
                  variant="default"
                  size="sm"
                  iconName="Play"
                  iconPosition="left"
                  iconSize={16}
                >
                  Continue
                </Button>
              </Link>
              
              <Link to="/community-leaderboards-competition-arena">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Trophy"
                  iconPosition="left"
                  iconSize={16}
                >
                  Compete
                </Button>
              </Link>
              
              <Button
                variant="ghost"
                size="sm"
                iconName="Users"
                iconPosition="left"
                iconSize={16}
              >
                Friends
              </Button>
            </div>
          </div>

          {/* Floating Action Button - Desktop */}
          <div className="hidden lg:block fixed bottom-8 right-8 z-40">
            <Link to="/interactive-lesson-player-learning-adventure">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-elevated cursor-pointer"
              >
                <Icon name="Play" size={24} color="white" />
              </motion.div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
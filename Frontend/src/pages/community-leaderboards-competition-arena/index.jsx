import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../components/AppIcon';

import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import LeaderboardCard from './components/LeaderboardCard';
import CategoryTabs from './components/CategoryTabs';
import FilterControls from './components/FilterControls';
import CollaborativeChallenges from './components/CollaborativeChallenges';
import AchievementShowcase from './components/AchievementShowcase';
import StatsOverview from './components/StatsOverview';

const CommunityLeaderboards = () => {
  const [activeCategory, setActiveCategory] = useState('xp');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [filters, setFilters] = useState({
    timePeriod: 'weekly',
    scope: 'grade',
    subject: 'all'
  });
  const [showEncouragementModal, setShowEncouragementModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Mock data for categories
  const categories = [
    { id: 'xp', name: 'XP Leaders', shortName: 'XP', icon: 'Star', isNew: false },
    { id: 'streak', name: 'Streak Masters', shortName: 'Streak', icon: 'Flame', isNew: false },
    { id: 'mastery', name: 'Subject Masters', shortName: 'Masters', icon: 'BookOpen', isNew: true },
    { id: 'challenges', name: 'Challenge Champions', shortName: 'Challenges', icon: 'Trophy', isNew: false },
    { id: 'collaboration', name: 'Team Players', shortName: 'Team', icon: 'Users', isNew: false }
  ];

  // Mock current user stats
  const currentUserStats = {
    currentRank: 15,
    rankChange: 3,
    totalXP: 12450,
    xpChange: 250,
    streak: 7,
    streakChange: 1,
    challengesWon: 12,
    challengesChange: 2
  };

  // Mock leaderboard data
  const leaderboardData = [
    {
      rank: 1,
      user: {
        id: 'user1',
        name: 'Emma Rodriguez',
        grade: 'Grade 10',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
      },
      score: 15420,
      change: 5,
      isCurrentUser: false,
      showBadge: true,
      badgeType: 'crown'
    },
    {
      rank: 2,
      user: {
        id: 'user2',
        name: 'Marcus Chen',
        grade: 'Grade 10',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
      },
      score: 14890,
      change: -1,
      isCurrentUser: false,
      showBadge: true,
      badgeType: 'medal'
    },
    {
      rank: 3,
      user: {
        id: 'user3',
        name: 'Sophia Williams',
        grade: 'Grade 10',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
      },
      score: 14250,
      change: 2,
      isCurrentUser: false,
      showBadge: true,
      badgeType: 'award'
    },
    {
      rank: 4,
      user: {
        id: 'user4',
        name: 'James Thompson',
        grade: 'Grade 10',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
      },
      score: 13780,
      change: 0,
      isCurrentUser: false,
      showBadge: false
    },
    {
      rank: 15,
      user: {
        id: 'currentUser',
        name: 'Alex Johnson',
        grade: 'Grade 10',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face'
      },
      score: 12450,
      change: 3,
      isCurrentUser: true,
      showBadge: false
    }
  ];

  // Mock collaborative challenges
  const collaborativeChallenges = [
    {
      id: 'challenge1',
      title: 'Math Marathon',
      subject: 'Mathematics',
      description: 'Solve 1000 math problems as a team to unlock exclusive badges and XP bonuses for all members.',
      icon: 'Calculator',
      reward: 5000,
      progress: 75,
      endDate: '2025-01-20T23:59:59',
      teamMembers: [
        { id: 'tm1', name: 'Alex', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face' },
        { id: 'tm2', name: 'Emma', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' },
        { id: 'tm3', name: 'Marcus', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' }
      ],
      maxMembers: 5,
      teamsCount: 24,
      isJoined: true
    },
    {
      id: 'challenge2',
      title: 'Science Quest',
      subject: 'Science',
      description: 'Complete interactive science experiments and quizzes to advance through different scientific eras.',
      icon: 'Microscope',
      reward: 3500,
      progress: 45,
      endDate: '2025-01-25T23:59:59',
      teamMembers: [
        { id: 'tm4', name: 'Sophia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' },
        { id: 'tm5', name: 'James', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' }
      ],
      maxMembers: 4,
      teamsCount: 18,
      isJoined: false
    }
  ];

  // Mock recent achievements
  const recentAchievements = [
    {
      id: 'ach1',
      title: 'Streak Master',
      description: 'Maintained a 30-day learning streak',
      icon: 'Flame',
      rarity: 'epic',
      earnedBy: 'Emma Rodriguez',
      earnedAt: '2025-01-12T10:30:00',
      xpReward: 500,
      userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
      isNew: true
    },
    {
      id: 'ach2',
      title: 'Math Wizard',
      description: 'Solved 100 advanced algebra problems',
      icon: 'Calculator',
      rarity: 'rare',
      earnedBy: 'Marcus Chen',
      earnedAt: '2025-01-12T08:15:00',
      xpReward: 300,
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
      isNew: false
    },
    {
      id: 'ach3',
      title: 'Team Leader',
      description: 'Led a team to victory in collaborative challenge',
      icon: 'Users',
      rarity: 'legendary',
      earnedBy: 'Sophia Williams',
      earnedAt: '2025-01-11T16:45:00',
      xpReward: 750,
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
      isNew: false
    }
  ];

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleTogglePrivacy = () => {
    setIsAnonymous(!isAnonymous);
  };

  const handleSendEncouragement = (userId) => {
    setSelectedUser(userId);
    setShowEncouragementModal(true);
  };

  const handleViewProfile = (userId) => {
    console.log('Viewing profile for user:', userId);
  };

  const handleJoinChallenge = (challengeId) => {
    console.log('Joining challenge:', challengeId);
  };

  const handleCreateTeam = () => {
    console.log('Creating new team');
  };

  const sendEncouragement = () => {
    console.log('Sending encouragement to user:', selectedUser);
    setShowEncouragementModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
                  Competition Arena
                </h1>
                <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                  Challenge yourself, celebrate achievements, and climb the leaderboards with fellow learners
                </p>
              </motion.div>
            </div>

            {/* Stats Overview */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <StatsOverview stats={currentUserStats} currentUser="currentUser" />
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Leaderboards */}
              <div className="lg:col-span-2 space-y-6">
                {/* Category Tabs */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <CategoryTabs
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={handleCategoryChange}
                  />
                </motion.div>

                {/* Filter Controls */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <FilterControls
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onTogglePrivacy={handleTogglePrivacy}
                    isAnonymous={isAnonymous}
                  />
                </motion.div>

                {/* Leaderboard List */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-surface border border-border rounded-gaming p-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-text-primary">
                      {categories?.find(cat => cat?.id === activeCategory)?.name} - {filters?.timePeriod}
                    </h2>
                    <div className="flex items-center space-x-2 text-sm text-text-secondary">
                      <Icon name="Users" size={16} />
                      <span>1,247 participants</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <AnimatePresence mode="wait">
                      {leaderboardData?.map((entry, index) => (
                        <motion.div
                          key={entry?.user?.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <LeaderboardCard
                            {...entry}
                            onSendEncouragement={handleSendEncouragement}
                            onViewProfile={handleViewProfile}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Load More Button */}
                  <div className="mt-6 text-center">
                    <Button variant="outline" iconName="ChevronDown" iconPosition="right">
                      Load More Rankings
                    </Button>
                  </div>
                </motion.div>

                {/* Collaborative Challenges */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <CollaborativeChallenges
                    challenges={collaborativeChallenges}
                    onJoinChallenge={handleJoinChallenge}
                    onCreateTeam={handleCreateTeam}
                  />
                </motion.div>
              </div>

              {/* Right Column - Achievements & Activity */}
              <div className="space-y-6">
                {/* Achievement Showcase */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <AchievementShowcase
                    achievements={recentAchievements}
                    currentUser="currentUser"
                  />
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="bg-surface border border-border rounded-gaming p-6"
                >
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="UserPlus"
                      iconPosition="left"
                    >
                      Find Study Partners
                    </Button>
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="MessageCircle"
                      iconPosition="left"
                    >
                      Join Study Groups
                    </Button>
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="Target"
                      iconPosition="left"
                    >
                      Set New Goals
                    </Button>
                  </div>
                </motion.div>

                {/* Motivational Quote */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-gaming p-6 text-center"
                >
                  <Icon name="Quote" size={24} color="var(--color-primary)" className="mx-auto mb-3" />
                  <blockquote className="text-text-primary font-medium mb-2">
                    "Every expert was once a beginner. Every pro was once an amateur."
                  </blockquote>
                  <cite className="text-sm text-text-secondary">- Robin Sharma</cite>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Encouragement Modal */}
      <AnimatePresence>
        {showEncouragementModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEncouragementModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-surface border border-border rounded-gaming p-6 max-w-md w-full"
              onClick={(e) => e?.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Heart" size={24} color="var(--color-secondary)" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  Send Encouragement
                </h3>
                <p className="text-text-secondary">
                  Send a motivational message to help your fellow learner!
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 border border-border rounded-gaming hover:bg-muted transition-smooth text-center">
                    <div className="text-2xl mb-1">🎉</div>
                    <div className="text-sm text-text-secondary">Great job!</div>
                  </button>
                  <button className="p-3 border border-border rounded-gaming hover:bg-muted transition-smooth text-center">
                    <div className="text-2xl mb-1">💪</div>
                    <div className="text-sm text-text-secondary">Keep going!</div>
                  </button>
                  <button className="p-3 border border-border rounded-gaming hover:bg-muted transition-smooth text-center">
                    <div className="text-2xl mb-1">🔥</div>
                    <div className="text-sm text-text-secondary">On fire!</div>
                  </button>
                  <button className="p-3 border border-border rounded-gaming hover:bg-muted transition-smooth text-center">
                    <div className="text-2xl mb-1">⭐</div>
                    <div className="text-sm text-text-secondary">Amazing!</div>
                  </button>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setShowEncouragementModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="default"
                    fullWidth
                    onClick={sendEncouragement}
                    iconName="Send"
                    iconPosition="right"
                  >
                    Send
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CommunityLeaderboards;
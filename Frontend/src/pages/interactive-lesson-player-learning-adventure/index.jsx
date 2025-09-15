import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import all components
import MascotCompanion from './components/MascotCompanion';
import QuestProgressMap from './components/QuestProgressMap';
import InteractiveExercise from './components/InteractiveExercise';
import AchievementCelebration from './components/AchievementCelebration';
import LessonHeader from './components/LessonHeader';
import CollaborativeFeatures from './components/CollaborativeFeatures';

const InteractiveLessonPlayer = () => {
  const navigate = useNavigate();
  const [currentPhase, setCurrentPhase] = useState('welcome');
  const [studentProgress, setStudentProgress] = useState({
    correctStreak: 0,
    recentMistakes: 0,
    totalXP: 2300,
    currentLevel: 12
  });
  const [showAchievement, setShowAchievement] = useState(false);
  const [showCollaboration, setShowCollaboration] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [lessonStats, setLessonStats] = useState({
    timeSpent: 0,
    problemsSolved: 3,
    accuracy: 85
  });

  // Mock lesson data
  const lessonData = {
    title: "Quadratic Functions & Graphing",
    subject: "Algebra II",
    difficulty: "medium",
    timeEstimate: 15,
    currentLesson: 3,
    totalLessons: 8,
    completedSections: [1, 2],
    currentSection: 3,
    upcomingSections: [4, 5, 6, 7, 8]
  };

  useEffect(() => {
    // Start lesson timer
    const timer = setInterval(() => {
      setLessonStats(prev => ({
        ...prev,
        timeSpent: prev?.timeSpent + 1
      }));
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Welcome phase
    if (currentPhase === 'welcome') {
      setTimeout(() => {
        setCurrentPhase('learning');
      }, 3000);
    }
  }, [currentPhase]);

  const handleMascotHint = () => {
    console.log('Hint requested');
  };

  const handleMascotEncouragement = () => {
    setStudentProgress(prev => ({
      ...prev,
      correctStreak: prev?.correctStreak + 1
    }));
  };

  const handleExerciseAnswer = (correct, answerId) => {
    setIsCorrect(correct);
    setShowFeedback(true);
    
    if (correct) {
      setStudentProgress(prev => ({
        ...prev,
        correctStreak: prev?.correctStreak + 1,
        totalXP: prev?.totalXP + 25
      }));
      
      setLessonStats(prev => ({
        ...prev,
        problemsSolved: prev?.problemsSolved + 1,
        accuracy: Math.round(((prev?.problemsSolved * prev?.accuracy / 100) + 1) / (prev?.problemsSolved + 1) * 100)
      }));

      // Trigger achievement after 3 correct answers
      if (studentProgress?.correctStreak >= 2) {
        setTimeout(() => {
          setShowAchievement(true);
        }, 2000);
      }
    } else {
      setStudentProgress(prev => ({
        ...prev,
        recentMistakes: prev?.recentMistakes + 1,
        correctStreak: 0
      }));
    }
  };

  const handleNextExercise = () => {
    setShowFeedback(false);
    setCurrentExercise(null);
    // Load next exercise logic here
  };

  const handleExitLesson = () => {
    navigate('/student-dashboard-quest-command-center');
  };

  const handleSettingsToggle = () => {
    console.log('Settings toggled');
  };

  const handleAchievementClose = () => {
    setShowAchievement(false);
  };

  const handleAchievementShare = () => {
    console.log('Achievement shared');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Lesson Header */}
        <LessonHeader
          lessonTitle={lessonData?.title}
          subject={lessonData?.subject}
          difficulty={lessonData?.difficulty}
          timeEstimate={lessonData?.timeEstimate}
          onExit={handleExitLesson}
          onSettings={handleSettingsToggle}
        />

        <div className="flex flex-col lg:flex-row min-h-screen">
          {/* Main Content Area */}
          <div className="flex-1 p-6 space-y-6">
            {/* Welcome Phase */}
            <AnimatePresence>
              {currentPhase === 'welcome' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-elevated">
                    <Icon name="Rocket" size={40} color="white" />
                  </div>
                  <h2 className="text-3xl font-poppins font-bold text-text-primary mb-4">
                    Welcome to Your Learning Adventure!
                  </h2>
                  <p className="text-lg text-text-secondary max-w-md mx-auto">
                    Ready to master quadratic functions? Your mascot companion is here to help you every step of the way!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Learning Phase */}
            {currentPhase === 'learning' && (
              <div className="space-y-6">
                {/* Lesson Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface border border-border rounded-gaming p-6 shadow-soft"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="BookOpen" size={16} color="white" />
                    </div>
                    <h3 className="text-lg font-poppins font-semibold text-text-primary">
                      Understanding Quadratic Functions
                    </h3>
                  </div>
                  
                  <div className="prose prose-sm max-w-none">
                    <p className="text-text-secondary mb-4">
                      A quadratic function is a polynomial function of degree 2. The general form is:
                    </p>
                    
                    <div className="bg-muted/50 p-4 rounded-gaming border border-border mb-4">
                      <code className="text-lg font-mono text-text-primary">f(x) = ax² + bx + c</code>
                    </div>
                    
                    <p className="text-text-secondary mb-4">
                      Where 'a', 'b', and 'c' are constants and a ≠ 0. The graph of a quadratic function is called a parabola.
                    </p>

                    {/* Interactive Graph Visualization */}
                    <div className="bg-white border border-border rounded-gaming p-6 mb-4">
                      <div className="text-center mb-4">
                        <h4 className="font-medium text-text-primary">Interactive Graph: f(x) = x² - 4x + 3</h4>
                      </div>
                      
                      <svg width="100%" height="300" viewBox="0 0 400 300" className="border border-border rounded">
                        {/* Grid */}
                        <defs>
                          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                        
                        {/* Axes */}
                        <line x1="0" y1="150" x2="400" y2="150" stroke="#6b7280" strokeWidth="2" />
                        <line x1="200" y1="0" x2="200" y2="300" stroke="#6b7280" strokeWidth="2" />
                        
                        {/* Parabola */}
                        <path 
                          d="M 120 240 Q 200 60 280 240" 
                          fill="none" 
                          stroke="var(--color-primary)" 
                          strokeWidth="3"
                        />
                        
                        {/* Key Points */}
                        <circle cx="200" cy="60" r="4" fill="var(--color-secondary)" />
                        <circle cx="160" cy="180" r="3" fill="var(--color-error)" />
                        <circle cx="240" cy="180" r="3" fill="var(--color-error)" />
                        
                        {/* Labels */}
                        <text x="205" y="55" fontSize="12" fill="var(--color-text-primary)">Vertex (2, -1)</text>
                        <text x="120" y="195" fontSize="10" fill="var(--color-text-primary)">x-intercept</text>
                        <text x="245" y="195" fontSize="10" fill="var(--color-text-primary)">x-intercept</text>
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Interactive Exercise */}
                <InteractiveExercise
                  exercise={currentExercise}
                  onAnswer={handleExerciseAnswer}
                  onNext={handleNextExercise}
                  showFeedback={showFeedback}
                  isCorrect={isCorrect}
                />

                {/* Performance Summary */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface border border-border rounded-gaming p-6 shadow-soft"
                >
                  <h3 className="text-lg font-poppins font-semibold text-text-primary mb-4">
                    Your Progress Today
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-primary/5 rounded-gaming">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="Clock" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-accent font-bold text-primary">{lessonStats?.timeSpent}</div>
                      <div className="text-sm text-text-secondary">Minutes Learned</div>
                    </div>
                    
                    <div className="text-center p-4 bg-success/5 rounded-gaming">
                      <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="CheckCircle2" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-accent font-bold text-success">{lessonStats?.problemsSolved}</div>
                      <div className="text-sm text-text-secondary">Problems Solved</div>
                    </div>
                    
                    <div className="text-center p-4 bg-achievement/5 rounded-gaming">
                      <div className="w-12 h-12 bg-achievement rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="Target" size={20} color="var(--color-achievement-foreground)" />
                      </div>
                      <div className="text-2xl font-accent font-bold text-achievement">{lessonStats?.accuracy}%</div>
                      <div className="text-sm text-text-secondary">Accuracy Rate</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:w-80 p-6 space-y-6 bg-muted/30">
            {/* Quest Progress Map */}
            <QuestProgressMap
              currentLesson={lessonData?.currentLesson}
              totalLessons={lessonData?.totalLessons}
              completedSections={lessonData?.completedSections}
              currentSection={lessonData?.currentSection}
              upcomingSections={lessonData?.upcomingSections}
            />

            {/* Quick Actions */}
            <div className="bg-surface border border-border rounded-gaming p-4 shadow-soft">
              <h4 className="font-medium text-text-primary mb-4">Quick Actions</h4>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Users"
                  onClick={() => setShowCollaboration(true)}
                >
                  Study with Friends
                </Button>
                
                <Button
                  variant="outline"
                  fullWidth
                  iconName="BookmarkPlus"
                >
                  Save for Later
                </Button>
                
                <Button
                  variant="outline"
                  fullWidth
                  iconName="Download"
                >
                  Download Notes
                </Button>
              </div>
            </div>

            {/* Accessibility Features */}
            <div className="bg-surface border border-border rounded-gaming p-4 shadow-soft">
              <h4 className="font-medium text-text-primary mb-4">Accessibility</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Text Size</span>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="sm">A</Button>
                    <Button variant="ghost" size="sm" className="text-lg">A</Button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">High Contrast</span>
                  <Button variant="ghost" size="sm" iconName="Contrast" />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Screen Reader</span>
                  <Button variant="ghost" size="sm" iconName="Volume2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mascot Companion */}
      <MascotCompanion
        currentPhase={currentPhase}
        studentProgress={studentProgress}
        onHintRequest={handleMascotHint}
        onEncouragement={handleMascotEncouragement}
      />
      {/* Achievement Celebration */}
      <AchievementCelebration
        achievement={null}
        isVisible={showAchievement}
        onClose={handleAchievementClose}
        onShare={handleAchievementShare}
      />
      {/* Collaborative Features */}
      <CollaborativeFeatures
        isVisible={showCollaboration}
        onClose={() => setShowCollaboration(false)}
      />
    </div>
  );
};

export default InteractiveLessonPlayer;
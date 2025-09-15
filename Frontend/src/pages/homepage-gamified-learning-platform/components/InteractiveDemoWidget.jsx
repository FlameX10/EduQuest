import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveDemoWidget = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [streak, setStreak] = useState(3);
  const [showCelebration, setShowCelebration] = useState(false);

  const demoQuestions = [
    {
      id: 1,
      subject: "Math",
      question: "What is 15 × 8?",
      options: ["110", "120", "130", "140"],
      correct: 1,
      xp: 25,
      explanation: "Great job! 15 × 8 = 120. You're mastering multiplication!"
    },
    {
      id: 2,
      subject: "Science",
      question: "What gas do plants absorb during photosynthesis?",
      options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
      correct: 1,
      xp: 30,
      explanation: "Excellent! Plants absorb CO₂ and release oxygen during photosynthesis."
    },
    {
      id: 3,
      subject: "History",
      question: "In which year did World War II end?",
      options: ["1944", "1945", "1946", "1947"],
      correct: 1,
      xp: 20,
      explanation: "Perfect! World War II ended in 1945 with the surrender of Japan."
    }
  ];

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmit = () => {
    const question = demoQuestions?.[currentQuestion];
    const isCorrect = selectedAnswer === question?.correct;
    
    if (isCorrect) {
      setXpEarned(prev => prev + question?.xp);
      setStreak(prev => prev + 1);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion < demoQuestions?.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Reset demo
        setTimeout(() => {
          setCurrentQuestion(0);
          setSelectedAnswer(null);
          setShowResult(false);
          setXpEarned(0);
          setStreak(3);
        }, 3000);
      }
    }, 2000);
  };

  const question = demoQuestions?.[currentQuestion];
  const isCorrect = selectedAnswer === question?.correct;

  return (
    <section className="py-20 bg-gradient-to-br from-muted to-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-text-primary mb-4">
            Experience Learning Like Never Before
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Try our interactive demo and see how we make learning addictive through gamification!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Demo Widget */}
            <div className="relative">
              <div className="bg-card border border-border rounded-gaming shadow-elevated p-6 relative overflow-hidden">
                {/* Simple Celebration */}
                {showCelebration && (
                  <div className="absolute inset-0 bg-primary/10 flex items-center justify-center z-10 rounded-gaming">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                        <Icon name="Star" size={24} color="white" />
                      </div>
                      <h3 className="text-xl font-bold text-primary">Great!</h3>
                      <p className="text-primary">+{question?.xp} XP Earned!</p>
                    </div>
                  </div>
                )}

                {/* Header Stats */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 bg-primary/10 rounded-full px-3 py-1">
                      <Icon name="Zap" size={16} color="var(--color-primary)" />
                      <span className="text-sm font-medium text-primary">{xpEarned} XP</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-achievement/10 rounded-full px-3 py-1">
                      <Icon name="Flame" size={16} color="var(--color-achievement)" />
                      <span className="text-sm font-medium text-achievement-foreground">{streak} streak</span>
                    </div>
                  </div>
                  <div className="text-sm text-text-secondary">
                    {currentQuestion + 1} of {demoQuestions?.length}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2 mb-6">
                  <div
                    className="bg-primary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${((currentQuestion + 1) / demoQuestions?.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                      <Icon name="BookOpen" size={14} color="white" />
                    </div>
                    <span className="text-sm font-medium text-secondary">{question?.subject}</span>
                  </div>
                  <h3 className="text-xl font-poppins font-semibold text-text-primary mb-4">
                    {question?.question}
                  </h3>
                </div>

                {/* Answer Options */}
                <div className="space-y-3 mb-6">
                  {question?.options?.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showResult}
                      className={`w-full p-4 text-left rounded-gaming border-2 transition-all duration-200 hover:scale-[1.01] ${
                        selectedAnswer === index
                          ? showResult
                            ? index === question?.correct
                              ? 'border-success bg-success/10 text-success' :'border-error bg-error/10 text-error' :'border-primary bg-primary/10 text-primary'
                          : showResult && index === question?.correct
                          ? 'border-success bg-success/10 text-success' :'border-border bg-surface hover:border-primary/50 hover:bg-primary/5'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswer === index
                            ? showResult
                              ? index === question?.correct
                                ? 'border-success bg-success' :'border-error bg-error' :'border-primary bg-primary'
                            : showResult && index === question?.correct
                            ? 'border-success bg-success' :'border-border'
                        }`}>
                          {((selectedAnswer === index && showResult) || (showResult && index === question?.correct)) && (
                            <Icon 
                              name={index === question?.correct ? "Check" : "X"} 
                              size={14} 
                              color="white" 
                            />
                          )}
                        </div>
                        <span className="font-medium">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Submit Button */}
                {!showResult && selectedAnswer !== null && (
                  <Button
                    onClick={handleSubmit}
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="ArrowRight"
                    iconPosition="right"
                  >
                    Submit Answer
                  </Button>
                )}

                {/* Result Explanation */}
                {showResult && (
                  <div
                    className={`p-4 rounded-gaming transition-all duration-300 ${
                      isCorrect ? 'bg-success/10 border border-success/20' : 'bg-error/10 border border-error/20'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon 
                        name={isCorrect ? "CheckCircle" : "XCircle"} 
                        size={20} 
                        color={isCorrect ? "var(--color-success)" : "var(--color-error)"} 
                      />
                      <div>
                        <p className={`font-medium ${isCorrect ? 'text-success' : 'text-error'}`}>
                          {isCorrect ? 'Correct!' : 'Not quite right'}
                        </p>
                        <p className="text-sm text-text-secondary mt-1">
                          {question?.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Features Showcase */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-gaming flex items-center justify-center flex-shrink-0">
                  <Icon name="Zap" size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="text-lg font-poppins font-semibold text-text-primary mb-2">
                    Instant XP Rewards
                  </h3>
                  <p className="text-text-secondary">
                    Every correct answer earns you experience points, making learning feel like leveling up in your favorite game.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-achievement/10 rounded-gaming flex items-center justify-center flex-shrink-0">
                  <Icon name="Flame" size={24} color="var(--color-achievement)" />
                </div>
                <div>
                  <h3 className="text-lg font-poppins font-semibold text-text-primary mb-2">
                    Streak System
                  </h3>
                  <p className="text-text-secondary">
                    Build daily learning streaks that motivate you to come back and continue your educational journey.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-gaming flex items-center justify-center flex-shrink-0">
                  <Icon name="Target" size={24} color="var(--color-secondary)" />
                </div>
                <div>
                  <h3 className="text-lg font-poppins font-semibold text-text-primary mb-2">
                    Adaptive Learning
                  </h3>
                  <p className="text-text-secondary">
                    Questions adapt to your skill level, ensuring you're always challenged but never overwhelmed.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-gaming flex items-center justify-center flex-shrink-0">
                  <Icon name="Users" size={24} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="text-lg font-poppins font-semibold text-text-primary mb-2">
                    Social Learning
                  </h3>
                  <p className="text-text-secondary">
                    Compete with friends, join study groups, and celebrate achievements together in our learning community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveDemoWidget;
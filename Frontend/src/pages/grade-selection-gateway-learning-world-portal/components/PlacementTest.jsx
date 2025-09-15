import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlacementTest = ({ isOpen, onClose, onRecommendation }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  const questions = [
    {
      id: 1,
      category: "Math",
      question: "What is the result of 3x + 5 = 14?",
      options: [
        { id: "a", text: "x = 3", points: { 6: 1, 7: 2, 8: 3, 9: 4 } },
        { id: "b", text: "x = 9", points: { 6: 0, 7: 0, 8: 0, 9: 0 } },
        { id: "c", text: "x = 4.67", points: { 6: 0, 7: 1, 8: 1, 9: 1 } },
        { id: "d", text: "I\'m not sure", points: { 6: 2, 7: 0, 8: 0, 9: 0 } }
      ]
    },
    {
      id: 2,
      category: "Science",
      question: "Which of the following best describes photosynthesis?",
      options: [
        { id: "a", text: "Plants eating sunlight", points: { 6: 2, 7: 1, 8: 0, 9: 0 } },
        { id: "b", text: "Converting light energy to chemical energy", points: { 6: 0, 7: 1, 8: 3, 9: 4 } },
        { id: "c", text: "Plants breathing oxygen", points: { 6: 1, 7: 0, 8: 0, 9: 0 } },
        { id: "d", text: "I need to learn more about this", points: { 6: 3, 7: 2, 8: 1, 9: 0 } }
      ]
    },
    {
      id: 3,
      category: "Reading",
      question: "What does it mean to 'analyze' a text?",
      options: [
        { id: "a", text: "Read it quickly", points: { 6: 1, 7: 0, 8: 0, 9: 0 } },
        { id: "b", text: "Examine its parts and meaning deeply", points: { 6: 0, 7: 2, 8: 4, 9: 4 } },
        { id: "c", text: "Summarize the main points", points: { 6: 2, 7: 3, 8: 2, 9: 1 } },
        { id: "d", text: "I\'m still learning this skill", points: { 6: 3, 7: 1, 8: 0, 9: 0 } }
      ]
    },
    {
      id: 4,
      category: "Problem Solving",
      question: "When facing a complex problem, what's your preferred approach?",
      options: [
        { id: "a", text: "Break it into smaller parts", points: { 6: 1, 7: 3, 8: 4, 9: 4 } },
        { id: "b", text: "Ask for help immediately", points: { 6: 3, 7: 2, 8: 1, 9: 0 } },
        { id: "c", text: "Try different solutions until one works", points: { 6: 2, 7: 4, 8: 3, 9: 2 } },
        { id: "d", text: "Look for similar problems I\'ve solved", points: { 6: 0, 7: 1, 8: 2, 9: 3 } }
      ]
    },
    {
      id: 5,
      category: "Learning Style",
      question: "How do you learn best?",
      options: [
        { id: "a", text: "Visual aids and colorful examples", points: { 6: 4, 7: 3, 8: 2, 9: 1 } },
        { id: "b", text: "Hands-on activities and experiments", points: { 6: 3, 7: 4, 8: 3, 9: 2 } },
        { id: "c", text: "Reading and taking detailed notes", points: { 6: 1, 7: 2, 8: 4, 9: 4 } },
        { id: "d", text: "Group discussions and collaboration", points: { 6: 2, 7: 3, 8: 3, 9: 3 } }
      ]
    }
  ];

  const handleAnswer = (questionId, optionId) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const calculateRecommendation = () => {
    const scores = { 6: 0, 7: 0, 8: 0, 9: 0, 10: 0, 11: 0, 12: 0 };
    
    questions?.forEach(question => {
      const selectedOption = question?.options?.find(opt => opt?.id === answers?.[question?.id]);
      if (selectedOption) {
        Object.entries(selectedOption?.points)?.forEach(([grade, points]) => {
          scores[parseInt(grade)] += points;
        });
      }
    });

    // Add some randomization for higher grades based on performance
    if (scores?.[8] > 12 || scores?.[9] > 12) {
      scores[10] = Math.max(0, scores?.[9] - 2);
      scores[11] = Math.max(0, scores?.[9] - 4);
      scores[12] = Math.max(0, scores?.[9] - 6);
    }

    const recommendedGrade = parseInt(Object.entries(scores)?.reduce((a, b) => scores?.[a?.[0]] > scores?.[b?.[0]] ? a : b)?.[0]);
    
    const gradeInfo = {
      6: { title: "Grade 6 - Explorer\'s Realm", reason: "Perfect for building strong foundations with engaging, visual learning experiences." },
      7: { title: "Grade 7 - Adventurer\'s Domain", reason: "Great balance of challenge and support as you develop critical thinking skills." },
      8: { title: "Grade 8 - Scholar\'s Territory", reason: "Ready for advanced concepts with strong problem-solving abilities." },
      9: { title: "Grade 9 - Freshman Academy", reason: "Prepared for high school level work with solid academic foundations." },
      10: { title: "Grade 10 - Sophomore Summit", reason: "Strong analytical skills ready for intermediate high school challenges." },
      11: { title: "Grade 11 - Junior Junction", reason: "Advanced reasoning abilities perfect for college preparation." },
      12: { title: "Grade 12 - Senior Sanctuary", reason: "Exceptional academic readiness for college-level coursework." }
    };

    return {
      grade: recommendedGrade,
      ...gradeInfo?.[recommendedGrade],
      confidence: Math.max(60, Math.min(95, (scores?.[recommendedGrade] / questions?.length) * 20 + 60)),
      alternatives: [
        Math.max(6, recommendedGrade - 1),
        Math.min(12, recommendedGrade + 1)
      ]?.filter(g => g !== recommendedGrade)
    };
  };

  const nextQuestion = () => {
    if (currentQuestion < questions?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const result = calculateRecommendation();
      setRecommendation(result);
      setIsCompleted(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsCompleted(false);
    setRecommendation(null);
  };

  const handleSelectRecommendation = () => {
    onRecommendation(recommendation?.grade);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <Icon name="Brain" size={24} color="white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Smart Placement Assessment</h2>
                  <p className="text-white/80 text-sm">Find your perfect starting grade</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <Icon name="X" size={20} />
              </Button>
            </div>
            
            {!isCompleted && (
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm text-white/80 mb-2">
                  <span>Question {currentQuestion + 1} of {questions?.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / questions?.length) * 100)}% Complete</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div 
                    className="bg-white rounded-full h-2 transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / questions?.length) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[60vh]">
            {!isCompleted ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
                    {questions?.[currentQuestion]?.category}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-6">
                    {questions?.[currentQuestion]?.question}
                  </h3>
                </div>

                <div className="space-y-3">
                  {questions?.[currentQuestion]?.options?.map((option) => (
                    <motion.button
                      key={option?.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(questions?.[currentQuestion]?.id, option?.id)}
                      className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                        answers?.[questions?.[currentQuestion]?.id] === option?.id
                          ? 'border-primary bg-primary/5 text-primary' :'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          answers?.[questions?.[currentQuestion]?.id] === option?.id
                            ? 'border-primary bg-primary' :'border-gray-300'
                        }`}>
                          {answers?.[questions?.[currentQuestion]?.id] === option?.id && (
                            <Icon name="Check" size={14} color="white" />
                          )}
                        </div>
                        <span className="font-medium">{option?.text}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto">
                  <Icon name="Trophy" size={32} color="white" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Assessment Complete!</h3>
                  <p className="text-gray-600">Based on your responses, here's our recommendation:</p>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/20">
                  <h4 className="text-xl font-bold text-primary mb-2">{recommendation?.title}</h4>
                  <p className="text-gray-700 mb-4">{recommendation?.reason}</p>
                  
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Icon name="Target" size={16} color="var(--color-primary)" />
                      <span>{recommendation?.confidence}% match</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={16} color="var(--color-secondary)" />
                      <span>Recommended by AI</span>
                    </div>
                  </div>
                </div>

                {recommendation?.alternatives && recommendation?.alternatives?.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-600 mb-3">You might also consider:</p>
                    <div className="flex justify-center space-x-3">
                      {recommendation?.alternatives?.map(grade => (
                        <button
                          key={grade}
                          onClick={() => onRecommendation(grade)}
                          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                        >
                          Grade {grade}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            {!isCompleted ? (
              <div className="flex items-center justify-between">
                <Button
                  variant="outline"
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                  iconName="ArrowLeft"
                  iconPosition="left"
                >
                  Previous
                </Button>
                
                <Button
                  onClick={nextQuestion}
                  disabled={!answers?.[questions?.[currentQuestion]?.id]}
                  iconName={currentQuestion === questions?.length - 1 ? "CheckCircle" : "ArrowRight"}
                  iconPosition="right"
                >
                  {currentQuestion === questions?.length - 1 ? "Complete" : "Next"}
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={restartTest} iconName="RotateCcw" iconPosition="left">
                  Retake Test
                </Button>
                
                <div className="flex space-x-3">
                  <Button variant="outline" onClick={onClose}>
                    Browse All Grades
                  </Button>
                  <Button onClick={handleSelectRecommendation} iconName="ArrowRight" iconPosition="right">
                    Choose Grade {recommendation?.grade}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PlacementTest;
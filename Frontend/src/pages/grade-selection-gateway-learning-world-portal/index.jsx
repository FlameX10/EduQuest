import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Import components
import WelcomeHero from './components/WelcomeHero';
import GradeCard from './components/GradeCard';
import PreviewModal from './components/PreviewModal';
import PlacementTest from './components/PlacementTest';
import SuccessStories from './components/SuccessStories';

const GradeSelectionGateway = () => {
  const navigate = useNavigate();
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [previewGrade, setPreviewGrade] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const grades = [6, 7, 8, 9, 10, 11, 12];

  // Handle grade selection
  const handleGradeSelect = (grade) => {
    setSelectedGrade(grade);
  };

  // Handle preview modal
  const handlePreview = (grade) => {
    setPreviewGrade(grade);
    setShowPreviewModal(true);
  };

  // Handle placement test
  const handleStartPlacement = () => {
    setShowPlacementTest(true);
  };

  const handlePlacementRecommendation = (recommendedGrade) => {
    setSelectedGrade(recommendedGrade);
    // Scroll to grade selection
    setTimeout(() => {
      document.getElementById('grade-selection')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  // Handle continue to dashboard
  const handleContinue = async () => {
    if (!selectedGrade) return;
    
    setIsLoading(true);
    
    // Simulate API call to save grade selection
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Navigate to dashboard
    navigate('/student-dashboard-quest-command-center');
  };

  // Auto-scroll to grade selection if coming from placement test
  useEffect(() => {
    if (selectedGrade && !showPlacementTest) {
      setTimeout(() => {
        document.getElementById('grade-selection')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [selectedGrade, showPlacementTest]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Grade Selection Gateway - Choose Your Learning Adventure | EduQuest Academy</title>
        <meta name="description" content="Select your grade level and begin your personalized learning journey with EduQuest Academy. Interactive grade selection with curriculum previews and smart placement assessment." />
        <meta name="keywords" content="grade selection, learning platform, education, middle school, high school, curriculum, placement test" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Welcome Hero Section */}
        <WelcomeHero onStartPlacement={handleStartPlacement} />

        {/* Grade Selection Section */}
        <section id="grade-selection" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Icon name="GraduationCap" size={16} />
                <span>Choose Your Grade Level</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
                Select Your Learning Realm
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Each grade level offers a unique learning experience tailored to your academic needs and maturity level. 
                Preview curricula, meet your mascot, and discover what makes each grade special.
              </p>
            </motion.div>

            {/* Grade Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {grades?.map((grade, index) => (
                <motion.div
                  key={grade}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <GradeCard
                    grade={grade}
                    isSelected={selectedGrade === grade}
                    onSelect={handleGradeSelect}
                    onPreview={handlePreview}
                  />
                </motion.div>
              ))}
            </div>

            {/* Selection Summary & Continue */}
            {selectedGrade && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/20 text-center"
              >
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={24} color="white" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-800">Grade {selectedGrade} Selected!</h3>
                    <p className="text-gray-600">Ready to begin your learning adventure?</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
                  <Button
                    variant="outline"
                    onClick={() => handlePreview(selectedGrade)}
                    iconName="Eye"
                    iconPosition="left"
                  >
                    Preview Grade {selectedGrade}
                  </Button>
                  <Button
                    size="lg"
                    onClick={handleContinue}
                    loading={isLoading}
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="px-8"
                  >
                    {isLoading ? 'Setting up your adventure...' : 'Start Learning Journey'}
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-gray-200">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">500+</div>
                    <div className="text-sm text-gray-600">Interactive Lessons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">50+</div>
                    <div className="text-sm text-gray-600">Achievement Badges</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-achievement">24/7</div>
                    <div className="text-sm text-gray-600">Learning Support</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Help Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mt-12"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Need Help Choosing?</h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  variant="outline"
                  onClick={handleStartPlacement}
                  iconName="Brain"
                  iconPosition="left"
                >
                  Take Smart Assessment
                </Button>
                <Button
                  variant="ghost"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Chat with Counselor
                </Button>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                Our smart assessment takes just 5 minutes and provides personalized grade recommendations based on your current knowledge level.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Success Stories Section */}
        <SuccessStories />

        {/* Footer CTA */}
        <section className="py-16 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Your Learning Adventure Awaits
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Join thousands of students who have transformed their education into an exciting quest for knowledge. 
                Every lesson is an adventure, every challenge is an opportunity to grow.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                {!selectedGrade ? (
                  <>
                    <Button
                      size="lg"
                      onClick={handleStartPlacement}
                      iconName="Brain"
                      iconPosition="left"
                      className="px-8"
                    >
                      Take Smart Assessment
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => document.getElementById('grade-selection')?.scrollIntoView({ behavior: 'smooth' })}
                      className="px-8"
                    >
                      Browse All Grades
                    </Button>
                  </>
                ) : (
                  <Button
                    size="lg"
                    onClick={handleContinue}
                    loading={isLoading}
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="px-8"
                  >
                    {isLoading ? 'Setting up your adventure...' : `Start Grade ${selectedGrade} Journey`}
                  </Button>
                )}
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center space-x-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-primary)" />
                  <span>Safe & Secure</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} color="var(--color-secondary)" />
                  <span>25K+ Students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} color="var(--color-achievement)" />
                  <span>Award Winning</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      {/* Modals */}
      <PreviewModal
        isOpen={showPreviewModal}
        onClose={() => setShowPreviewModal(false)}
        grade={previewGrade}
        onSelectGrade={handleGradeSelect}
      />
      <PlacementTest
        isOpen={showPlacementTest}
        onClose={() => setShowPlacementTest(false)}
        onRecommendation={handlePlacementRecommendation}
      />
    </div>
  );
};

export default GradeSelectionGateway;
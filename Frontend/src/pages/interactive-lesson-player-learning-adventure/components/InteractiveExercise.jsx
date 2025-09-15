import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveExercise = ({ exercise, onAnswer, onNext, showFeedback, isCorrect }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [draggedItem, setDraggedItem] = useState(null);
  const [dropZones, setDropZones] = useState({});
  const [drawingPath, setDrawingPath] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);

  const exerciseData = {
    id: 1,
    type: "multiple-choice",
    question: "What is the solution to the equation 2x + 6 = 14?",
    explanation: "To solve 2x + 6 = 14, first subtract 6 from both sides: 2x = 8. Then divide both sides by 2: x = 4.",
    options: [
      { id: 'a', text: 'x = 3', isCorrect: false },
      { id: 'b', text: 'x = 4', isCorrect: true },
      { id: 'c', text: 'x = 5', isCorrect: false },
      { id: 'd', text: 'x = 6', isCorrect: false }
    ],
    hint: "Remember to isolate x by performing the same operation on both sides of the equation.",
    difficulty: "medium",
    xpReward: 25
  };

  const dragDropData = {
    id: 2,
    type: "drag-drop",
    question: "Arrange the steps to solve 3x - 9 = 12 in the correct order:",
    items: [
      { id: 1, text: "3x - 9 = 12", position: null },
      { id: 2, text: "3x = 21", position: null },
      { id: 3, text: "x = 7", position: null }
    ],
    dropZones: [
      { id: 'step1', label: 'Step 1' },
      { id: 'step2', label: 'Step 2' },
      { id: 'step3', label: 'Step 3' }
    ]
  };

  const handleMultipleChoice = (optionId) => {
    setSelectedAnswer(optionId);
    const selectedOption = exerciseData?.options?.find(opt => opt?.id === optionId);
    onAnswer(selectedOption?.isCorrect, optionId);
  };

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, zoneId) => {
    e?.preventDefault();
    if (draggedItem) {
      setDropZones(prev => ({
        ...prev,
        [zoneId]: draggedItem
      }));
      setDraggedItem(null);
    }
  };

  const handleDrawingStart = (e) => {
    setIsDrawing(true);
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;
    setDrawingPath(`M ${x} ${y}`);
  };

  const handleDrawingMove = (e) => {
    if (!isDrawing) return;
    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = e?.clientX - rect?.left;
    const y = e?.clientY - rect?.top;
    setDrawingPath(prev => `${prev} L ${x} ${y}`);
  };

  const handleDrawingEnd = () => {
    setIsDrawing(false);
  };

  const renderMultipleChoice = () => (
    <div className="space-y-4">
      <div className="bg-muted/50 p-4 rounded-gaming border border-border">
        <h3 className="text-lg font-poppins font-semibold text-text-primary mb-2">
          {exerciseData?.question}
        </h3>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Zap" size={16} color="var(--color-achievement)" />
          <span>+{exerciseData?.xpReward} XP</span>
          <div className="w-1 h-1 bg-text-muted rounded-full"></div>
          <span className="capitalize">{exerciseData?.difficulty}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {exerciseData?.options?.map((option) => (
          <motion.button
            key={option?.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleMultipleChoice(option?.id)}
            disabled={showFeedback}
            className={`p-4 text-left rounded-gaming border-2 transition-all duration-300 ${
              selectedAnswer === option?.id
                ? showFeedback
                  ? option?.isCorrect
                    ? 'bg-success/10 border-success text-success' :'bg-error/10 border-error text-error' :'bg-primary/10 border-primary text-primary' :'bg-surface border-border text-text-primary hover:border-primary/50 hover:bg-primary/5'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedAnswer === option?.id
                  ? showFeedback
                    ? option?.isCorrect
                      ? 'border-success bg-success' :'border-error bg-error' :'border-primary bg-primary' :'border-border'
              }`}>
                {selectedAnswer === option?.id && (
                  <Icon 
                    name={showFeedback ? (option?.isCorrect ? "Check" : "X") : "Check"} 
                    size={14} 
                    color="white" 
                  />
                )}
              </div>
              <span className="font-medium">{option?.text}</span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );

  const renderDragDrop = () => (
    <div className="space-y-6">
      <div className="bg-muted/50 p-4 rounded-gaming border border-border">
        <h3 className="text-lg font-poppins font-semibold text-text-primary">
          {dragDropData?.question}
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Draggable Items */}
        <div className="space-y-3">
          <h4 className="font-medium text-text-primary">Available Steps:</h4>
          {dragDropData?.items?.map((item) => (
            <motion.div
              key={item?.id}
              draggable
              onDragStart={(e) => handleDragStart(e, item)}
              whileHover={{ scale: 1.02 }}
              className="p-3 bg-surface border border-border rounded-gaming cursor-move hover:border-primary/50 transition-all duration-200"
            >
              <div className="flex items-center space-x-2">
                <Icon name="GripVertical" size={16} color="var(--color-text-muted)" />
                <span className="font-mono text-text-primary">{item?.text}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Drop Zones */}
        <div className="space-y-3">
          <h4 className="font-medium text-text-primary">Solution Order:</h4>
          {dragDropData?.dropZones?.map((zone) => (
            <div
              key={zone?.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, zone?.id)}
              className="min-h-16 p-3 border-2 border-dashed border-border rounded-gaming bg-muted/30 flex items-center justify-center transition-all duration-200 hover:border-primary/50"
            >
              {dropZones?.[zone?.id] ? (
                <div className="flex items-center space-x-2">
                  <Icon name="Check" size={16} color="var(--color-success)" />
                  <span className="font-mono text-text-primary">{dropZones?.[zone?.id]?.text}</span>
                </div>
              ) : (
                <span className="text-text-muted">{zone?.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderDrawingTool = () => (
    <div className="space-y-4">
      <div className="bg-muted/50 p-4 rounded-gaming border border-border">
        <h3 className="text-lg font-poppins font-semibold text-text-primary">
          Graph the function: y = 2x + 1
        </h3>
        <p className="text-sm text-text-secondary mt-1">
          Use the drawing tool below to sketch the graph
        </p>
      </div>

      <div className="relative bg-white border border-border rounded-gaming overflow-hidden">
        <svg
          width="100%"
          height="300"
          onMouseDown={handleDrawingStart}
          onMouseMove={handleDrawingMove}
          onMouseUp={handleDrawingEnd}
          className="cursor-crosshair"
        >
          {/* Grid */}
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Axes */}
          <line x1="0" y1="150" x2="100%" y2="150" stroke="#6b7280" strokeWidth="2" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#6b7280" strokeWidth="2" />
          
          {/* Drawing Path */}
          {drawingPath && (
            <path d={drawingPath} fill="none" stroke="var(--color-primary)" strokeWidth="3" strokeLinecap="round" />
          )}
        </svg>

        <div className="absolute top-2 right-2 flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDrawingPath('')}
            iconName="RotateCcw"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-surface border border-border rounded-gaming p-6 shadow-soft">
      {/* Exercise Type Indicator */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Icon name="Brain" size={16} color="white" />
          </div>
          <span className="font-medium text-text-primary">Interactive Exercise</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <Icon name="Clock" size={16} />
          <span>5 min</span>
        </div>
      </div>
      {/* Exercise Content */}
      {exercise?.type === 'drag-drop' ? renderDragDrop() : 
       exercise?.type === 'drawing' ? renderDrawingTool() : 
       renderMultipleChoice()}
      {/* Feedback Section */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`mt-6 p-4 rounded-gaming border-2 ${
              isCorrect 
                ? 'bg-success/10 border-success' :'bg-warning/10 border-warning'
            }`}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={isCorrect ? "CheckCircle2" : "AlertCircle"} 
                size={20} 
                color={isCorrect ? "var(--color-success)" : "var(--color-warning)"} 
              />
              <div className="flex-1">
                <h4 className={`font-medium ${isCorrect ? 'text-success' : 'text-warning'}`}>
                  {isCorrect ? 'Excellent work!' : 'Not quite right'}
                </h4>
                <p className="text-sm text-text-secondary mt-1">
                  {exerciseData?.explanation}
                </p>
                {!isCorrect && (
                  <p className="text-sm text-text-secondary mt-2">
                    <strong>Hint:</strong> {exerciseData?.hint}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Action Buttons */}
      <div className="flex items-center justify-between mt-6">
        <Button
          variant="outline"
          iconName="HelpCircle"
          onClick={() => {}}
        >
          Need Help?
        </Button>
        
        {showFeedback && (
          <Button
            variant="default"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={onNext}
          >
            Continue
          </Button>
        )}
      </div>
    </div>
  );
};

export default InteractiveExercise;
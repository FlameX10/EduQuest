import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const QuestCreator = () => {
  const [questForm, setQuestForm] = useState({
    title: '',
    subject: 'math',
    difficulty: 'medium',
    estimatedTime: '30',
    description: '',
    objectives: ['']
  });

  const [activeTab, setActiveTab] = useState('basic');

  const subjects = [
    { value: 'math', label: 'Mathematics', icon: 'Calculator' },
    { value: 'science', label: 'Science', icon: 'Microscope' },
    { value: 'history', label: 'History', icon: 'Clock' },
    { value: 'english', label: 'English', icon: 'BookOpen' }
  ];

  const difficulties = [
    { value: 'easy', label: 'Easy', color: 'success', description: 'Basic concepts' },
    { value: 'medium', label: 'Medium', color: 'warning', description: 'Intermediate level' },
    { value: 'hard', label: 'Hard', color: 'error', description: 'Advanced concepts' }
  ];

  const questTemplates = [
    {
      id: 1,
      name: "Problem Solving Adventure",
      description: "Multi-step problem solving with real-world applications",
      icon: "Puzzle",
      color: "primary"
    },
    {
      id: 2,
      name: "Interactive Exploration",
      description: "Hands-on discovery learning with simulations",
      icon: "Search",
      color: "secondary"
    },
    {
      id: 3,
      name: "Collaborative Challenge",
      description: "Team-based learning with peer interaction",
      icon: "Users",
      color: "achievement"
    },
    {
      id: 4,
      name: "Assessment Quest",
      description: "Comprehensive evaluation with instant feedback",
      icon: "CheckCircle",
      color: "success"
    }
  ];

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: 'Info' },
    { id: 'content', label: 'Content', icon: 'FileText' },
    { id: 'settings', label: 'Settings', icon: 'Settings' },
    { id: 'preview', label: 'Preview', icon: 'Eye' }
  ];

  const handleInputChange = (field, value) => {
    setQuestForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addObjective = () => {
    setQuestForm(prev => ({
      ...prev,
      objectives: [...prev?.objectives, '']
    }));
  };

  const updateObjective = (index, value) => {
    setQuestForm(prev => ({
      ...prev,
      objectives: prev?.objectives?.map((obj, i) => i === index ? value : obj)
    }));
  };

  const removeObjective = (index) => {
    setQuestForm(prev => ({
      ...prev,
      objectives: prev?.objectives?.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-poppins font-bold text-text-primary">Quest Creator</h2>
          <p className="text-sm text-text-secondary mt-1">Build engaging interactive lessons</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Icon name="Save" size={16} className="mr-2" />
            Save Draft
          </Button>
          <Button variant="default" size="sm">
            <Icon name="Play" size={16} className="mr-2" />
            Publish Quest
          </Button>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-muted/50 p-1 rounded-gaming">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-gaming transition-smooth ${
              activeTab === tab?.id
                ? 'bg-surface text-primary shadow-soft'
                : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="font-medium">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-96">
        {activeTab === 'basic' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <Input
                  label="Quest Title"
                  type="text"
                  placeholder="Enter an engaging quest title"
                  value={questForm?.title}
                  onChange={(e) => handleInputChange('title', e?.target?.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Subject</label>
                <div className="grid grid-cols-2 gap-2">
                  {subjects?.map((subject) => (
                    <button
                      key={subject?.value}
                      onClick={() => handleInputChange('subject', subject?.value)}
                      className={`flex items-center space-x-2 p-3 rounded-gaming border transition-smooth ${
                        questForm?.subject === subject?.value
                          ? 'border-primary bg-primary/10 text-primary' :'border-border bg-muted/30 text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      <Icon name={subject?.icon} size={18} />
                      <span className="font-medium">{subject?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Difficulty Level</label>
                <div className="space-y-2">
                  {difficulties?.map((difficulty) => (
                    <button
                      key={difficulty?.value}
                      onClick={() => handleInputChange('difficulty', difficulty?.value)}
                      className={`w-full flex items-center justify-between p-3 rounded-gaming border transition-smooth ${
                        questForm?.difficulty === difficulty?.value
                          ? `border-${difficulty?.color} bg-${difficulty?.color}/10 text-${difficulty?.color}`
                          : 'border-border bg-muted/30 text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full bg-${difficulty?.color}`}></div>
                        <div className="text-left">
                          <span className="font-medium">{difficulty?.label}</span>
                          <p className="text-xs opacity-80">{difficulty?.description}</p>
                        </div>
                      </div>
                      {questForm?.difficulty === difficulty?.value && (
                        <Icon name="Check" size={16} />
                      )}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Input
                  label="Estimated Time (minutes)"
                  type="number"
                  placeholder="30"
                  value={questForm?.estimatedTime}
                  onChange={(e) => handleInputChange('estimatedTime', e?.target?.value)}
                  min="5"
                  max="120"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">Quest Description</label>
              <textarea
                value={questForm?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                placeholder="Describe what students will learn and accomplish in this quest..."
                className="w-full p-3 border border-border rounded-gaming bg-input text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                rows={4}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-text-primary">Learning Objectives</label>
                <Button variant="outline" size="sm" onClick={addObjective}>
                  <Icon name="Plus" size={16} className="mr-2" />
                  Add Objective
                </Button>
              </div>
              <div className="space-y-3">
                {questForm?.objectives?.map((objective, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-1">
                      <Input
                        type="text"
                        placeholder={`Learning objective ${index + 1}`}
                        value={objective}
                        onChange={(e) => updateObjective(index, e?.target?.value)}
                      />
                    </div>
                    {questForm?.objectives?.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeObjective(index)}
                        className="text-error hover:text-error hover:bg-error/10"
                      >
                        <Icon name="Trash2" size={16} />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-6">
            <div>
              <h3 className="font-poppins font-semibold text-text-primary mb-4">Choose Quest Template</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questTemplates?.map((template) => (
                  <div
                    key={template?.id}
                    className="p-4 border border-border rounded-gaming hover:border-primary/50 cursor-pointer transition-smooth"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-12 h-12 bg-${template?.color}/10 rounded-gaming flex items-center justify-center`}>
                        <Icon name={template?.icon} size={24} className={`text-${template?.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-poppins font-semibold text-text-primary mb-1">{template?.name}</h4>
                        <p className="text-sm text-text-secondary">{template?.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <h3 className="font-poppins font-semibold text-text-primary mb-4">Content Builder</h3>
              <div className="bg-muted/30 rounded-gaming p-6 text-center">
                <Icon name="FileText" size={48} className="text-text-secondary mx-auto mb-4" />
                <h4 className="font-poppins font-semibold text-text-primary mb-2">Content Editor</h4>
                <p className="text-sm text-text-secondary mb-4">
                  Add interactive elements, questions, and multimedia content to your quest
                </p>
                <Button variant="default">
                  <Icon name="Plus" size={16} className="mr-2" />
                  Add Content Block
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-poppins font-semibold text-text-primary">Quest Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-gaming">
                    <div>
                      <span className="font-medium text-text-primary">Allow Retries</span>
                      <p className="text-sm text-text-secondary">Students can retry failed attempts</p>
                    </div>
                    <button className="w-12 h-6 bg-primary rounded-full relative">
                      <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-gaming">
                    <div>
                      <span className="font-medium text-text-primary">Show Hints</span>
                      <p className="text-sm text-text-secondary">Provide helpful hints during quest</p>
                    </div>
                    <button className="w-12 h-6 bg-primary rounded-full relative">
                      <div className="w-5 h-5 bg-white rounded-full absolute right-0.5 top-0.5"></div>
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-gaming">
                    <div>
                      <span className="font-medium text-text-primary">Collaborative Mode</span>
                      <p className="text-sm text-text-secondary">Enable team-based completion</p>
                    </div>
                    <button className="w-12 h-6 bg-border rounded-full relative">
                      <div className="w-5 h-5 bg-white rounded-full absolute left-0.5 top-0.5"></div>
                    </button>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-poppins font-semibold text-text-primary">Rewards & Recognition</h3>
                <div className="space-y-3">
                  <Input
                    label="XP Reward"
                    type="number"
                    placeholder="100"
                    value="100"
                  />
                  <Input
                    label="Badge Name"
                    type="text"
                    placeholder="Quest Master"
                    value="Quest Master"
                  />
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">Achievement Level</label>
                    <select className="w-full p-3 border border-border rounded-gaming bg-input text-text-primary focus:outline-none focus:ring-2 focus:ring-primary">
                      <option value="bronze">Bronze Achievement</option>
                      <option value="silver">Silver Achievement</option>
                      <option value="gold">Gold Achievement</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'preview' && (
          <div className="space-y-6">
            <div className="bg-muted/30 rounded-gaming p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-gaming flex items-center justify-center">
                  <Icon name="BookOpen" size={32} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-poppins font-bold text-text-primary">
                    {questForm?.title || 'Untitled Quest'}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary mt-1">
                    <span className="capitalize">{questForm?.subject}</span>
                    <span>•</span>
                    <span className="capitalize">{questForm?.difficulty}</span>
                    <span>•</span>
                    <span>{questForm?.estimatedTime} minutes</span>
                  </div>
                </div>
              </div>
              <p className="text-text-secondary mb-4">
                {questForm?.description || 'No description provided yet.'}
              </p>
              <div className="flex items-center space-x-4">
                <Button variant="default" size="sm">
                  <Icon name="Play" size={16} className="mr-2" />
                  Start Quest
                </Button>
                <div className="flex items-center space-x-2 text-sm text-text-secondary">
                  <Icon name="Star" size={16} className="text-achievement" />
                  <span>100 XP</span>
                </div>
              </div>
            </div>
            <div className="text-center py-8">
              <Icon name="Eye" size={48} className="text-text-secondary mx-auto mb-4" />
              <h4 className="font-poppins font-semibold text-text-primary mb-2">Quest Preview</h4>
              <p className="text-sm text-text-secondary">
                Complete the basic information to see a full preview of your quest
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestCreator;
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CollaborativeFeatures = ({ isVisible, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      message: "Hey! I\'m stuck on problem #3. Anyone know how to factor this?",
      timestamp: new Date(Date.now() - 300000),
      isHelp: true
    },
    {
      id: 2,
      sender: "Marcus Johnson",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      message: "Sure! Remember to look for common factors first. What\'s the GCF of the terms?",
      timestamp: new Date(Date.now() - 240000),
      isHelp: false
    },
    {
      id: 3,
      sender: "You",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      message: "Thanks for the hint! I think I got it now 🎉",
      timestamp: new Date(Date.now() - 180000),
      isHelp: false
    }
  ]);

  const studyGroups = [
    {
      id: 1,
      name: "Algebra Warriors",
      members: 12,
      topic: "Quadratic Functions",
      isActive: true,
      avatar: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=150"
    },
    {
      id: 2,
      name: "Math Ninjas",
      members: 8,
      topic: "Graphing Techniques",
      isActive: false,
      avatar: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=150"
    },
    {
      id: 3,
      name: "Problem Solvers",
      members: 15,
      topic: "General Help",
      isActive: true,
      avatar: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=150"
    }
  ];

  const sharedProblems = [
    {
      id: 1,
      title: "Challenging Quadratic",
      problem: "Solve: 2x² - 8x + 6 = 0",
      sharedBy: "Emma Wilson",
      likes: 5,
      comments: 3,
      difficulty: "hard"
    },
    {
      id: 2,
      title: "Interesting Graph",
      problem: "Graph: f(x) = x² - 4x + 3",
      sharedBy: "Alex Rivera",
      likes: 8,
      comments: 2,
      difficulty: "medium"
    }
  ];

  const handleSendMessage = () => {
    if (message?.trim()) {
      const newMessage = {
        id: messages?.length + 1,
        sender: "You",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
        message: message,
        timestamp: new Date(),
        isHelp: false
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const formatTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  const renderChatTab = () => (
    <div className="flex flex-col h-96">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 p-4">
        {messages?.map((msg) => (
          <motion.div
            key={msg?.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex space-x-3 ${msg?.sender === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <img
              src={msg?.avatar}
              alt={msg?.sender}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className={`flex-1 max-w-xs ${msg?.sender === 'You' ? 'text-right' : ''}`}>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-medium text-text-primary">{msg?.sender}</span>
                <span className="text-xs text-text-muted">{formatTime(msg?.timestamp)}</span>
                {msg?.isHelp && (
                  <div className="px-2 py-0.5 bg-warning/20 text-warning text-xs rounded-full">
                    Help Request
                  </div>
                )}
              </div>
              <div className={`p-3 rounded-gaming text-sm ${
                msg?.sender === 'You' ?'bg-primary text-primary-foreground' :'bg-muted text-text-primary'
              }`}>
                {msg?.message}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Message Input */}
      <div className="border-t border-border p-4">
        <div className="flex space-x-2">
          <Input
            placeholder="Ask for help or share insights..."
            value={message}
            onChange={(e) => setMessage(e?.target?.value)}
            onKeyPress={(e) => e?.key === 'Enter' && handleSendMessage()}
            className="flex-1"
          />
          <Button
            variant="default"
            iconName="Send"
            onClick={handleSendMessage}
            disabled={!message?.trim()}
          />
        </div>
      </div>
    </div>
  );

  const renderGroupsTab = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-text-primary">Study Groups</h4>
        <Button variant="outline" size="sm" iconName="Plus">
          Create Group
        </Button>
      </div>

      {studyGroups?.map((group) => (
        <motion.div
          key={group?.id}
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-surface border border-border rounded-gaming hover:border-primary/50 transition-all duration-200 cursor-pointer"
        >
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={group?.avatar}
                alt={group?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              {group?.isActive && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
              )}
            </div>
            
            <div className="flex-1">
              <h5 className="font-medium text-text-primary">{group?.name}</h5>
              <p className="text-sm text-text-secondary">{group?.topic}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Icon name="Users" size={12} color="var(--color-text-muted)" />
                <span className="text-xs text-text-muted">{group?.members} members</span>
                {group?.isActive && (
                  <span className="text-xs text-success">• Active now</span>
                )}
              </div>
            </div>

            <Button variant="ghost" size="sm">
              Join
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderSharedTab = () => (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-text-primary">Shared Problems</h4>
        <Button variant="outline" size="sm" iconName="Share2">
          Share Current
        </Button>
      </div>

      {sharedProblems?.map((problem) => (
        <motion.div
          key={problem?.id}
          whileHover={{ scale: 1.02 }}
          className="p-4 bg-surface border border-border rounded-gaming hover:border-primary/50 transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-2">
            <h5 className="font-medium text-text-primary">{problem?.title}</h5>
            <div className={`px-2 py-1 text-xs rounded-full ${
              problem?.difficulty === 'hard' ? 'bg-error/20 text-error' :
              problem?.difficulty === 'medium'? 'bg-warning/20 text-warning' : 'bg-success/20 text-success'
            }`}>
              {problem?.difficulty}
            </div>
          </div>
          
          <div className="bg-muted/50 p-3 rounded-gaming mb-3">
            <code className="text-sm font-mono text-text-primary">{problem?.problem}</code>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-text-secondary">
              <span>by {problem?.sharedBy}</span>
              <div className="flex items-center space-x-1">
                <Icon name="Heart" size={14} />
                <span>{problem?.likes}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="MessageCircle" size={14} />
                <span>{problem?.comments}</span>
              </div>
            </div>
            
            <Button variant="ghost" size="sm" iconName="ExternalLink">
              Try It
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 300 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed top-20 right-4 bottom-4 w-96 bg-surface border border-border rounded-gaming shadow-elevated z-40 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-poppins font-semibold text-text-primary">Collaborate</h3>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={16} />
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {[
              { id: 'chat', label: 'Chat', icon: 'MessageCircle' },
              { id: 'groups', label: 'Groups', icon: 'Users' },
              { id: 'shared', label: 'Shared', icon: 'Share2' }
            ]?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 text-sm font-medium transition-colors duration-200 ${
                  activeTab === tab?.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden">
            {activeTab === 'chat' && renderChatTab()}
            {activeTab === 'groups' && renderGroupsTab()}
            {activeTab === 'shared' && renderSharedTab()}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CollaborativeFeatures;
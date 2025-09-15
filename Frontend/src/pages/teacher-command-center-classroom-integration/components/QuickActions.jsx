import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const quickActions = [
    {
      id: 1,
      title: "Create Quest",
      description: "Build interactive lessons",
      icon: "Plus",
      variant: "default",
      action: () => console.log("Create Quest")
    },
    {
      id: 2,
      title: "Class Challenge",
      description: "Set group objectives",
      icon: "Target",
      variant: "secondary",
      action: () => console.log("Class Challenge")
    },
    {
      id: 3,
      title: "Send Message",
      description: "Communicate with students",
      icon: "MessageSquare",
      variant: "outline",
      action: () => console.log("Send Message")
    },
    {
      id: 4,
      title: "Export Reports",
      description: "Download analytics",
      icon: "Download",
      variant: "ghost",
      action: () => console.log("Export Reports")
    }
  ];

  return (
    <div className="bg-surface rounded-gaming border border-border p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-poppins font-bold text-text-primary">Quick Actions</h2>
        <Icon name="Zap" size={20} className="text-primary" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <Button
            key={action?.id}
            variant={action?.variant}
            onClick={action?.action}
            className="h-auto p-4 flex flex-col items-start text-left space-y-2"
          >
            <div className="flex items-center space-x-3 w-full">
              <div className="w-10 h-10 bg-primary/10 rounded-gaming flex items-center justify-center">
                <Icon name={action?.icon} size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-poppins font-semibold text-text-primary">{action?.title}</h3>
                <p className="text-sm text-text-secondary">{action?.description}</p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
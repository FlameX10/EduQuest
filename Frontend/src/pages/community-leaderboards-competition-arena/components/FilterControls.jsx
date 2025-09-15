import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const FilterControls = ({ 
  filters, 
  onFilterChange, 
  onTogglePrivacy,
  isAnonymous 
}) => {
  const timeOptions = [
    { value: 'daily', label: 'Today' },
    { value: 'weekly', label: 'This Week' },
    { value: 'monthly', label: 'This Month' },
    { value: 'allTime', label: 'All Time' }
  ];

  const scopeOptions = [
    { value: 'friends', label: 'Friends Only' },
    { value: 'grade', label: 'My Grade' },
    { value: 'school', label: 'My School' },
    { value: 'global', label: 'Global' }
  ];

  const subjectOptions = [
    { value: 'all', label: 'All Subjects' },
    { value: 'math', label: 'Mathematics' },
    { value: 'science', label: 'Science' },
    { value: 'english', label: 'English' },
    { value: 'history', label: 'History' },
    { value: 'geography', label: 'Geography' }
  ];

  return (
    <div className="bg-surface border border-border rounded-gaming p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Filters</h3>
        <button
          onClick={onTogglePrivacy}
          className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm transition-smooth ${
            isAnonymous 
              ? 'bg-secondary/10 text-secondary' :'bg-muted text-text-secondary hover:bg-border'
          }`}
        >
          <Icon name={isAnonymous ? 'EyeOff' : 'Eye'} size={14} />
          <span>{isAnonymous ? 'Anonymous' : 'Public'}</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Select
          label="Time Period"
          options={timeOptions}
          value={filters?.timePeriod}
          onChange={(value) => onFilterChange('timePeriod', value)}
        />

        <Select
          label="Scope"
          options={scopeOptions}
          value={filters?.scope}
          onChange={(value) => onFilterChange('scope', value)}
        />

        <Select
          label="Subject"
          options={subjectOptions}
          value={filters?.subject}
          onChange={(value) => onFilterChange('subject', value)}
        />
      </div>
    </div>
  );
};

export default FilterControls;
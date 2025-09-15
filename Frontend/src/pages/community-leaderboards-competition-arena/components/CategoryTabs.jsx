import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryTabs = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-gaming">
      {categories?.map((category) => (
        <button
          key={category?.id}
          onClick={() => onCategoryChange(category?.id)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-gaming transition-smooth font-medium ${
            activeCategory === category?.id
              ? 'bg-primary text-primary-foreground shadow-soft'
              : 'text-text-secondary hover:text-primary hover:bg-surface'
          }`}
        >
          <Icon name={category?.icon} size={16} />
          <span className="hidden sm:inline">{category?.name}</span>
          <span className="sm:hidden">{category?.shortName}</span>
          {category?.isNew && (
            <div className="w-2 h-2 bg-error rounded-full"></div>
          )}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
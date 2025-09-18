import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Sun, Moon } from 'lucide-react';
import Icon from '../AppIcon';
import Button from './Button';
import { useTheme } from '../../contexts/ThemeContext';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme, isLight } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  // Navigation items for authenticated users
  const authenticatedNavItems = [
    { 
      name: 'Dashboard', 
      path: '/student-dashboard-quest-command-center',
      icon: 'LayoutDashboard'
    },
    { 
      name: 'Learn', 
      path: '/interactive-lesson-player-learning-adventure',
      icon: 'BookOpen'
    },
    { 
      name: 'Compete', 
      path: '/community-leaderboards-competition-arena',
      icon: 'Trophy'
    },
    { 
      name: 'Teach', 
      path: '/teacher-command-center-classroom-integration',
      icon: 'Users'
    }
  ];

  // Navigation items for non-authenticated users
  const publicNavItems = [
    { 
      name: 'Explore', 
      path: '/grade-selection-gateway-learning-world-portal',
      icon: 'Compass'
    },
    { 
      name: 'Help', 
      path: '#',
      icon: 'HelpCircle'
    },
    { 
      name: 'About', 
      path: '#',
      icon: 'Info'
    }
  ];

  const secondaryNavItems = [
    { 
      name: 'Grade Selection', 
      path: '/grade-selection-gateway-learning-world-portal',
      icon: 'GraduationCap'
    }
  ];

  // Use different nav items based on authentication
  const primaryNavItems = isAuthenticated ? authenticatedNavItems : publicNavItems;

  const isActiveRoute = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMoreMenu = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border shadow-soft">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo Section */}
        <Link 
          to="/homepage-gamified-learning-platform" 
          className="flex items-center space-x-3 hover:opacity-80 transition-smooth"
        >
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-soft">
              <Icon name="Zap" size={24} color="white" strokeWidth={2.5} />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-achievement rounded-full flex items-center justify-center">
              <Icon name="Star" size={10} color="var(--color-achievement-foreground)" />
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-poppins font-bold text-primary">EduQuest</h1>
            <p className="text-xs text-text-secondary font-accent">Academy</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {primaryNavItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-gaming transition-smooth ${
                isActiveRoute(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'text-text-secondary hover:text-primary hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={18} />
              <span className="font-medium">{item?.name}</span>
            </Link>
          ))}
          
          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              onClick={toggleMoreMenu}
              className="flex items-center space-x-2"
            >
              <Icon name="MoreHorizontal" size={18} />
              <span className="font-medium">More</span>
            </Button>
            
            {isMoreMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsMoreMenuOpen(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-gaming shadow-elevated z-20">
                  {secondaryNavItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      onClick={() => setIsMoreMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 hover:bg-muted transition-smooth first:rounded-t-gaming last:rounded-b-gaming ${
                        isActiveRoute(item?.path) ? 'bg-muted text-primary' : 'text-text-secondary'
                      }`}
                    >
                      <Icon name={item?.icon} size={18} />
                      <span className="font-medium">{item?.name}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        {/* User Actions */}
        <div className="flex items-center space-x-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-all duration-300 hover:scale-105 shadow-soft"
            aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
          >
            {isLight ? (
              <Moon 
                className="h-4 w-4 text-foreground transition-all duration-300" 
                strokeWidth={2}
              />
            ) : (
              <Sun 
                className="h-4 w-4 text-yellow-500 transition-all duration-300" 
                strokeWidth={2}
              />
            )}
          </button>

          {/* Streak Counter - Only for authenticated users */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-achievement/10 rounded-full">
              <Icon name="Flame" size={16} color="var(--color-achievement)" />
              <span className="text-sm font-accent font-medium text-achievement-foreground">7</span>
            </div>
          )}

          {/* XP Counter - Only for authenticated users */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-primary/10 rounded-full">
              <Icon name="Star" size={16} color="var(--color-primary)" />
              <span className="text-sm font-accent font-medium text-primary">1,250 XP</span>
            </div>
          )}

          {/* Auth Action */}
          {isAuthenticated ? (
            <Button variant="outline" size="sm" onClick={logout} iconName="LogOut">Logout</Button>
          ) : (
            <Link to="/login">
              <Button variant="default" size="sm" iconName="LogIn">Login</Button>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMobileMenu}
            className="lg:hidden"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/20 z-40 lg:hidden" 
            onClick={closeMobileMenu}
          />
          <div className="absolute top-full left-0 right-0 bg-surface border-b border-border shadow-elevated z-50 lg:hidden">
            <nav className="px-4 py-4 space-y-2">
              {primaryNavItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-gaming transition-smooth ${
                    isActiveRoute(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-text-secondary hover:text-primary hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="font-medium">{item?.name}</span>
                </Link>
              ))}
              
              <div className="border-t border-border pt-2 mt-2">
                {secondaryNavItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-gaming transition-smooth ${
                      isActiveRoute(item?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-text-secondary hover:text-primary hover:bg-muted'
                    }`}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span className="font-medium">{item?.name}</span>
                  </Link>
                ))}
              </div>

              {/* Mobile Stats - Only for authenticated users */}
              {isAuthenticated && (
                <div className="flex items-center justify-center space-x-6 pt-4 border-t border-border">
                  {/* Mobile Dark Mode Toggle */}
                  <button
                    onClick={toggleTheme}
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-border hover:bg-muted transition-all duration-300"
                    aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
                  >
                    {isLight ? (
                      <Moon 
                        className="h-4 w-4 text-foreground transition-all duration-300" 
                        strokeWidth={2}
                      />
                    ) : (
                      <Sun 
                        className="h-4 w-4 text-yellow-500 transition-all duration-300" 
                        strokeWidth={2}
                      />
                    )}
                  </button>
                  
                  <div className="flex items-center space-x-2">
                    <Icon name="Flame" size={18} color="var(--color-achievement)" />
                    <span className="text-sm font-accent font-medium">7 Day Streak</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Star" size={18} color="var(--color-primary)" />
                    <span className="text-sm font-accent font-medium">1,250 XP</span>
                  </div>
                </div>
              )}
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
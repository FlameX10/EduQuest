import React from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const StatCard = ({ icon, label, value, color = 'primary' }) => {
  return (
    <div className="p-5 rounded-gaming bg-surface border border-border shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-wide text-text-secondary">{label}</div>
          <div className={`text-2xl font-bold text-${color}`}>{value}</div>
        </div>
        <div className={`w-10 h-10 rounded-xl bg-${color}/10 flex items-center justify-center`}>
          <Icon name={icon} size={18} className={`text-${color}`} />
        </div>
      </div>
    </div>
  );
};

const AppHome = () => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 rounded-gaming p-8 mb-8"
          >
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="text-sm text-text-secondary">Welcome,</div>
                <h1 className="text-3xl font-poppins font-bold text-text-primary">{user?.name || 'Explorer'}</h1>
                <p className="text-text-secondary mt-2 max-w-2xl">Pick up where you left off, or jump into something new. Your learning adventure continues!</p>
              </div>
              <div className="flex items-center gap-3">
                <Link to="/interactive-lesson-player-learning-adventure">
                  <Button variant="default" iconName="Play" iconPosition="left">Continue lesson</Button>
                </Link>
                <Button variant="outline" onClick={logout} iconName="LogOut">Logout</Button>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon="Flame" label="Streak" value="7 days" color="achievement" />
            <StatCard icon="Star" label="Total XP" value="12,450" color="primary" />
            <StatCard icon="CheckCircle2" label="Lessons Completed" value="42" color="success" />
            <StatCard icon="Trophy" label="Badges" value="9" color="secondary" />
          </div>

          {/* Featured Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="lg:col-span-2 space-y-6">
              <div className="bg-surface border border-border rounded-gaming p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-text-primary">Continue your quests</h2>
                  <Link to="/student-dashboard-quest-command-center" className="text-sm text-primary hover:underline">View all</Link>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { title: 'Quadratic Functions', subject: 'Mathematics', progress: 65 },
                    { title: 'Photosynthesis', subject: 'Science', progress: 30 }
                  ].map((q, i) => (
                    <div key={i} className="p-4 rounded-xl bg-background border border-border">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-text-secondary">{q.subject}</div>
                          <div className="text-text-primary font-medium">{q.title}</div>
                        </div>
                        <div className="text-sm text-text-secondary">{q.progress}%</div>
                      </div>
                      <div className="h-2 bg-muted rounded-full mt-3">
                        <div className="h-2 bg-primary rounded-full" style={{ width: `${q.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface border border-border rounded-gaming p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-text-primary">Recommended for you</h2>
                  <Link to="/grade-selection-gateway-learning-world-portal" className="text-sm text-primary hover:underline">Browse</Link>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {["Algebra II", "Biology Basics", "World History"].map((t, i) => (
                    <div key={i} className="rounded-xl border border-border bg-gradient-to-br from-primary/5 to-secondary/5 p-4">
                      <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center mb-3">
                        <Icon name="BookOpen" size={18} />
                      </div>
                      <div className="text-text-primary font-medium">{t}</div>
                      <div className="text-sm text-text-secondary">Adaptive · 20–30 min</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="space-y-6">
              <div className="bg-surface border border-border rounded-gaming p-6 shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-text-primary">Today’s focus</h3>
                  <Icon name="Target" size={18} />
                </div>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center justify-between"><span className="text-text-secondary">Finish Algebra lesson</span><span className="text-primary">25 XP</span></li>
                  <li className="flex items-center justify-between"><span className="text-text-secondary">Complete quiz</span><span className="text-secondary">50 XP</span></li>
                  <li className="flex items-center justify-between"><span className="text-text-secondary">Streak booster</span><span className="text-achievement">+1 day</span></li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-secondary/10 to-accent/10 border border-secondary/20 rounded-gaming p-6 text-center">
                <Icon name="Trophy" size={24} className="mx-auto mb-2" />
                <div className="text-text-primary font-medium mb-2">Compete on leaderboards</div>
                <div className="text-sm text-text-secondary mb-4">Join challenges and climb the ranks with your peers.</div>
                <Link to="/community-leaderboards-competition-arena"><Button variant="outline" iconName="Trophy">Open Arena</Button></Link>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AppHome;



import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import NotFound from "pages/NotFound";
import TeacherCommandCenter from './pages/teacher-command-center-classroom-integration';
import InteractiveLessonPlayer from './pages/interactive-lesson-player-learning-adventure';
import Homepage from './pages/homepage-gamified-learning-platform';
import StudentDashboard from './pages/student-dashboard-quest-command-center';
import CommunityLeaderboards from './pages/community-leaderboards-competition-arena';
import GradeSelectionGateway from './pages/grade-selection-gateway-learning-world-portal';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import AppHome from './pages/app/AppHome';
import RouteGuard from './components/RouteGuard';
import { AuthProvider } from './context/AuthContext';

const Routes = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ErrorBoundary>
            <ScrollToTop />
            <RouterRoutes>
              {/* Public routes (pre-login landing) */}
              <Route path="/" element={<Homepage />} />
              <Route path="/homepage-gamified-learning-platform" element={<Homepage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* App routes */}
              <Route path="/app" element={<RouteGuard><AppHome /></RouteGuard>} />
              {/* Keep Dashboard protected */}
              <Route path="/student-dashboard-quest-command-center" element={<RouteGuard><StudentDashboard /></RouteGuard>} />
              {/* Make the rest public for preview before login */}
              <Route path="/teacher-command-center-classroom-integration" element={<TeacherCommandCenter />} />
              <Route path="/interactive-lesson-player-learning-adventure" element={<InteractiveLessonPlayer />} />
              <Route path="/community-leaderboards-competition-arena" element={<CommunityLeaderboards />} />
              <Route path="/grade-selection-gateway-learning-world-portal" element={<GradeSelectionGateway />} />

              <Route path="*" element={<NotFound />} />
            </RouterRoutes>
          </ErrorBoundary>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default Routes;
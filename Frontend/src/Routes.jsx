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

const Routes = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ErrorBoundary>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<Homepage />} />
            <Route path="/teacher-command-center-classroom-integration" element={<TeacherCommandCenter />} />
            <Route path="/interactive-lesson-player-learning-adventure" element={<InteractiveLessonPlayer />} />
            <Route path="/homepage-gamified-learning-platform" element={<Homepage />} />
            <Route path="/student-dashboard-quest-command-center" element={<StudentDashboard />} />
            <Route path="/community-leaderboards-competition-arena" element={<CommunityLeaderboards />} />
            <Route path="/grade-selection-gateway-learning-world-portal" element={<GradeSelectionGateway />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </ErrorBoundary>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default Routes;
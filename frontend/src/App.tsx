import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { PortfolioProvider } from './context/PortfolioContext';
import { AuthProvider } from './context/AuthContext';
import { HomePage } from './pages/public/HomePage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { AdminLayout } from './components/admin/AdminLayout';
import { DashboardOverviewPage } from './pages/admin/DashboardOverviewPage';
import { ProjectsManagePage } from './pages/admin/ProjectsManagePage';
import { SkillsManagePage } from './pages/admin/SkillsManagePage';
import { ExperienceManagePage } from './pages/admin/ExperienceManagePage';
import { EducationManagePage } from './pages/admin/EducationManagePage';
import { CertificationsManagePage } from './pages/admin/CertificationsManagePage';
import { AchievementsManagePage } from './pages/admin/AchievementsManagePage';
import { ProfileManagePage } from './pages/admin/ProfileManagePage';
import { MessagesManagePage } from './pages/admin/MessagesManagePage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PortfolioProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Portfolio Route */}
              <Route path="/" element={<HomePage />} />

              {/* Admin Login Route */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Protected Admin Console Routes */}
              <Route path="/admin" element={<ProtectedRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<Navigate to="/admin/dashboard" replace />} />
                  <Route path="dashboard" element={<DashboardOverviewPage />} />
                  <Route path="projects" element={<ProjectsManagePage />} />
                  <Route path="skills" element={<SkillsManagePage />} />
                  <Route path="experience" element={<ExperienceManagePage />} />
                  <Route path="education" element={<EducationManagePage />} />
                  <Route path="certifications" element={<CertificationsManagePage />} />
                  <Route path="achievements" element={<AchievementsManagePage />} />
                  <Route path="profile" element={<ProfileManagePage />} />
                  <Route path="messages" element={<MessagesManagePage />} />
                </Route>
              </Route>

              {/* Catch-all fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </PortfolioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;

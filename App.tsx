
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import PlaceholderPage from './pages/PlaceholderPage';
import TierProtectedRoute from './components/TierProtectedRoute';
import UpgradePage from './pages/UpgradePage';
import HomePage from './pages/HomePage';
import AgencySnapshotPage from './pages/AgencySnapshotPage';
import ClarityCompassPage from './pages/ClarityCompassPage';
import OptimizationOrientationPage from './pages/OptimizationOrientationPage';
import FounderEvolutionPage from './pages/FounderEvolutionPage';
import GrowthVelocityPage from './pages/GrowthVelocityPage';
import GapAwarenessPage from './pages/GapAwarenessPage';
import AELadderResultsPage from './pages/AELadderResultsPage';
import MaturityAuditResultsPage from './pages/MaturityAuditResultsPage';
import { AuthProvider } from './context/AuthContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<PlaceholderPage title="Login" showNav={false} />} />
          <Route path="/signup" element={<PlaceholderPage title="Sign Up" showNav={false} />} />
          <Route path="/forgot-password" element={<PlaceholderPage title="Forgot Password" showNav={false} />} />

          {/* Authenticated Routes wrapped in AppLayout */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<HomePage />} />
            
            {/* Vision & Identity */}
            <Route path="vision-identity">
              <Route path="agency-snapshot" element={<AgencySnapshotPage />} />
              <Route path="clarity-compass" element={<ClarityCompassPage />} />
              <Route path="growth-velocity" element={<GrowthVelocityPage />} />
              <Route path="optimization-orientation" element={<OptimizationOrientationPage />} />
              <Route path="founder-evolution" element={<FounderEvolutionPage />} />
              <Route path="gap-awareness" element={<GapAwarenessPage />} />
            </Route>
            
            {/* Diagnostics */}
            <Route path="diagnostics">
              <Route index element={<PlaceholderPage title="Diagnostics" />} />
              <Route path="ae-ladder" element={
                <TierProtectedRoute requiredTier="snapshot">
                  <AELadderResultsPage />
                </TierProtectedRoute>
              } />
              <Route path="maturity-audit" element={
                <TierProtectedRoute requiredTier="diagnostic">
                  <MaturityAuditResultsPage />
                </TierProtectedRoute>
              } />
            </Route>
            
            <Route path="dashboards" element={<PlaceholderPage title="Dashboards" />} />
            
            <Route path="architect-os" element={
              <TierProtectedRoute requiredTier="pro">
                <PlaceholderPage title="Architect OS" />
              </TierProtectedRoute>
            } />

            <Route path="upgrade/:tier" element={<UpgradePage />} />
            <Route path="resources" element={<PlaceholderPage title="Resources" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          </Route>

          {/* 404 Redirect */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;

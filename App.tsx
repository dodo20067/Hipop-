
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './app/page';
import Login from './app/login/page';
import Dashboard from './app/dashboard/page';
import Bots from './app/bots/page';
import Plans from './app/plans/page';
import Settings from './app/settings/page';

/**
 * App component acting as the root orchestrator.
 * It uses HashRouter to enable navigation in the SPA environment
 * while mimicking the Next.js page structure requested by the user.
 */
const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bots" element={<Bots />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/settings" element={<Settings />} />
        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
};

export default App;

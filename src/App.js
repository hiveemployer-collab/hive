import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPageGlassy';
import AuthPage from './components/AuthPage';
import PostJobForm from './components/PostJobForm';
import PostServiceForm from './components/PostServiceForm';
import Dashboard from './components/Dashboard';
import ProfileSettings from './components/ProfileSettings';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/post-job" element={<PostJobForm />} />
        <Route path="/post-service" element={<PostServiceForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileSettings />} />
        <Route path="/navigation" element={<Navigation />} />
      </Routes>
    </Router>
  );
}

export default App;
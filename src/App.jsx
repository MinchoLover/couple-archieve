import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

import CustomCursor from './components/CustomCursor/CustomCursor';
import AuthWrapper from './components/ui/AuthWrapper';

import LandingPage from './pages/LandingPage/LandingPage';
import ArchivePage from './pages/ArchivePage/ArchivePage';
import LoginPage from './pages/LoginPage/LoginPage';

import './App.css';

// A layout component that uses AuthWrapper to protect its children
const ProtectedLayout = () => (
  <AuthWrapper>
    <Outlet /> {/* Renders the nested route's element */}
  </AuthWrapper>
);

function App() {
  return (
    <div className="App">
      <CustomCursor />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        {/* Routes inside here are protected */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/archive" element={<ArchivePage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;

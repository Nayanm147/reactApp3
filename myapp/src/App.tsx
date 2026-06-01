
import { useState, useEffect } from 'react';
import Nav from './components/nav';
import AppRoutes from './routings/approutes';
import Register from './components/register';
import Login from './components/login';
import { Routes, Route, Navigate } from 'react-router-dom';

import './App.css'

function App() {
  const [loggedIn, setLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('loggedIn') === 'true';
  });

  useEffect(() => {
    // keep localStorage in sync
    localStorage.setItem('loggedIn', loggedIn ? 'true' : 'false');
  }, [loggedIn]);

  const handleLogin = () => setLoggedIn(true);
  const handleLogout = () => setLoggedIn(false);

  // If user is not logged in, render minimal routes with Register as initial page.
  if (!loggedIn) {
    return (
      <div>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/" element={<Navigate to="/register" replace />} />
        </Routes>
      </div>
    );
  }

  return (
    <>
      <Nav loggedIn={loggedIn} onLogout={handleLogout} />
      <AppRoutes />
    </>
  )
}

export default App

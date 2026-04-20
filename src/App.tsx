import React, { useState } from 'react';
import { AuthScreen } from './components/auth-screen';
import { Dashboard } from './components/dashboard';
import { LandingPage } from './components/landing-page';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'auth' | 'landing' | 'dashboard'>('auth');
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const handleLogin = (userData: { name: string; email: string }) => {
    setUser(userData);
    setCurrentScreen('landing');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('auth');
  };

  const navigateTo = (screen: 'auth' | 'landing' | 'dashboard') => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'auth' && (
        <AuthScreen onLogin={handleLogin} />
      )}
      
      {currentScreen === 'landing' && user && (
        <LandingPage 
          user={user} 
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
      
      {currentScreen === 'dashboard' && user && (
        <Dashboard 
          user={user} 
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}
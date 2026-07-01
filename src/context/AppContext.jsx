import { createContext, useState, useContext, useEffect } from 'react';

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState('Mila');
  const [notifications, setNotifications] = useState(3);

  // Read the theme from localStorage or use 'light' by default.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Save the theme whenever it changes.
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  const addNotification = () => setNotifications(n => n + 1);
  const resetNotifications = () => setNotifications(0);

  const value = {
    user,
    setUser,
    theme,
    toggleTheme,
    notifications,
    addNotification,
    resetNotifications
  };

  // React 19 syntax: use <AppContext> instead of <AppContext.Provider>.
  return (
    <AppContext value={value}>
      {children}
    </AppContext>
  );
}

// Custom hook for safe context access.
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/organisms/Header';
import { Dashboard } from './components/organisms/Dashboard';

// Create an inner wrapper so useApp can provide the dynamic theme styles.
function AppContent() {
  const { theme } = useApp();

  return (
    <div style={{
      padding: '20px',
      minHeight: '100vh',
      backgroundColor: theme === 'light' ? '#fff' : '#222',
      color: theme === 'light' ? '#000' : '#fff',
      transition: 'all 0.3s ease'
    }}>
      <Header />
      <Dashboard />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

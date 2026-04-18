import { useTheme } from '../context/ThemeContext';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: '2rem' }}>
      <h1 style={{ marginBottom: '1.5rem', fontFamily: 'Outfit, sans-serif' }}>Settings</h1>
      
      <div style={{ 
        background: 'var(--bg-surface)', 
        border: '1px solid var(--border-color)', 
        borderRadius: 'var(--radius-xl)', 
        padding: '2rem',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem' }}>Appearance</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              Toggle between dark and light themes across the application.
            </p>
          </div>
          
          <button 
            onClick={toggleTheme}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'var(--accent-primary)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background 0.2s'
            }}
          >
            {theme === 'dark' ? 'Switch to Light Theme ☀️' : 'Switch to Dark Theme 🌙'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import styles from './Header.module.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('jwttoken');
    Cookies.remove('credentials');
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <h2 className={styles.title}>Tax Loss Harvesting</h2>
      
      <div className={styles.actions}>
        <div className={styles.userProfile}>
          <div className={styles.avatar}>JS</div>
          <span className={styles.userName}>Jane Smith</span>
        </div>
        
        <button onClick={handleLogout} className={styles.iconBtn} aria-label="Logout" style={{ color: 'var(--status-danger)', cursor: 'pointer', border: 'none', background: 'transparent' }}>
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;

import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Activity, Settings, Hexagon } from 'lucide-react';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoContainer}>
        <Hexagon size={28} className={styles.logoIcon} />
        <span className={styles.logoText}>HarvestFlow</span>
      </div>
      
      <nav className={styles.nav}>
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
        >
          <LayoutDashboard size={20} className={styles.navIcon} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink 
          to="/analytics" 
          className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
        >
          <Activity size={20} className={styles.navIcon} />
          <span>Analytics</span>
        </NavLink>
        
        <div style={{ flex: 1 }}></div>
        
        <NavLink 
          to="/settings" 
          className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem}
        >
          <Settings size={20} className={styles.navIcon} />
          <span>Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;

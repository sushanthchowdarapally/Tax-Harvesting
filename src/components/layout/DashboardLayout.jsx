import styles from './Layout.module.css';
import Sidebar from './Sidebar';
import Header from './Header';

const DashboardLayout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.mainContent}>
        <Header />
        <main className={styles.pageContainer}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

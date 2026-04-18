import React, { Suspense, useDeferredValue } from 'react';
import styles from './Dashboard.module.css';
import { useHarvestContext } from '../context/HarvestContext';

const HoldingsTable = React.lazy(() => import('../components/dashboard/HoldingsTable'));
const CapitalGainsCard = React.lazy(() => import('../components/dashboard/CapitalGainsCard'));

const SpinnerFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
    <div className="animate-pulse" style={{ width: '24px', height: '24px', borderRadius: '50%', border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }}></div>
  </div>
);

const Dashboard = () => {
  const { baseCapitalGains, afterHarvestingMetrics, loading, error } = useHarvestContext();
  const deferredBase = useDeferredValue(baseCapitalGains);
  const deferredAfter = useDeferredValue(afterHarvestingMetrics);

  if (loading) {
    return (
      <div className={styles.dashboard} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
          <div className="animate-pulse" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--border-color)', borderTopColor: 'var(--accent-primary)', animation: 'spin 1s linear infinite' }}></div>
          <h2>Loading Tax Configuration...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.dashboard}>
        <div style={{ background: 'var(--status-danger-bg)', border: '1px solid var(--status-danger)', padding: '2rem', borderRadius: 'var(--radius-lg)', color: 'var(--status-danger)', textAlign: 'center' }}>
          <h2 style={{ marginBottom: '1rem' }}>Connection Error</h2>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            style={{ marginTop: '1.5rem', padding: '0.75rem 1.5rem', background: 'var(--status-danger)', color: 'white', border: 'none', borderRadius: 'var(--radius-md)', cursor: 'pointer', fontWeight: 600, transition: 'background 0.2s' }}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Tax Loss Harvesting</h1>
          <p className={styles.subtitle}>Select assets from your holdings to simulate tax loss harvesting and offset capital gains.</p>
        </div>
      </header>

      <Suspense fallback={<SpinnerFallback />}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <CapitalGainsCard 
            title="Pre-Harvesting" 
            data={deferredBase} 
            isAfterHarvesting={false} 
          />
          <CapitalGainsCard 
            title="After-Harvesting" 
            data={deferredAfter || deferredBase} 
            isAfterHarvesting={true}
            highlightSavings={deferredAfter?.taxSaved}
          />
        </div>
      </Suspense>

      <div style={{ display: 'block' }}>
        <Suspense fallback={<SpinnerFallback />}>
          <HoldingsTable />
        </Suspense>
      </div>
    </div>
  );
};

export default Dashboard;

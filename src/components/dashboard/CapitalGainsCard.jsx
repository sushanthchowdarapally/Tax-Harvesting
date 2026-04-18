import styles from './CapitalGainsCard.module.css';

const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(val);

const CapitalGainsCard = ({ title, data, isAfterHarvesting, highlightSavings }) => {
  if (!data) return null;

  return (
    <div className={`${styles.card} ${isAfterHarvesting ? styles.afterHarvest : styles.preHarvest}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
      </div>
      
      <div className={styles.tableBlock}>
        <div className={styles.row}>
          <div className={styles.colLabel}></div>
          <div className={styles.colHeader}>Short-term</div>
          <div className={styles.colHeader}>Long-term</div>
        </div>
        
        <div className={styles.row}>
          <div className={styles.colLabel}>Profits</div>
          <div className={styles.colValue}>{formatCurrency(data.stcgProfit)}</div>
          <div className={styles.colValue}>{formatCurrency(data.ltcgProfit)}</div>
        </div>
        
        <div className={styles.row}>
          <div className={styles.colLabel}>Losses</div>
          <div className={styles.colValue}>{formatCurrency(data.stcgLoss)}</div>
          <div className={styles.colValue}>{formatCurrency(data.ltcgLoss)}</div>
        </div>
        
        <div className={`${styles.row} ${styles.rowHighlight}`}>
          <div className={styles.colLabel}>Net Capital Gains</div>
          <div className={styles.colValue}>{formatCurrency(data.netStcg)}</div>
          <div className={styles.colValue}>{formatCurrency(data.netLtcg)}</div>
        </div>
      </div>

      <div className={styles.footerRow}>
        <span className={styles.footerLabel}>
          {isAfterHarvesting ? 'Effective Capital Gains:' : 'Realised Capital Gains:'}
        </span>
        <span className={styles.footerValue}>{formatCurrency(data.netCapitalGain)}</span>
      </div>

      {isAfterHarvesting && highlightSavings > 0.000001 && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(255, 255, 255, 0.15)', borderRadius: 'var(--radius-md)', fontWeight: '600' }}>
          ✨ You're reducing your taxable baseline! (Estimated drop: {formatCurrency(highlightSavings)})
        </div>
      )}
      {isAfterHarvesting && data.harvestedStcgLoss > 0 && (
        <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa', borderRadius: 'var(--radius-md)', fontWeight: '600' }}>
          📉 Your taxable gains are reduced by {formatCurrency(data.harvestedStcgLoss)}
        </div>
      )}
    </div>
  );
};

export default CapitalGainsCard;

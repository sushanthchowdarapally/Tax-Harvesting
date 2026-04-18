import styles from './MetricCard.module.css';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const MetricCard = ({ title, value, icon: Icon, trend, subtitle, variant = 'primary' }) => {
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  const isPositive = trend >= 0;

  return (
    <div className={`${styles.card} ${styles[variant]} animate-fade-in`}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        {Icon && (
          <div className={styles.iconWrapper}>
            <Icon size={18} />
          </div>
        )}
      </div>
      
      <div className={styles.value}>
        {formatCurrency(value)}
      </div>
      
      {(trend !== undefined || subtitle) && (
        <div className={styles.footer}>
          {trend !== undefined && (
            <span className={`${styles.trend} ${isPositive ? styles.trendUp : styles.trendDown}`}>
              {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              {Math.abs(trend)}%
            </span>
          )}
          {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
        </div>
      )}
    </div>
  );
};

export default MetricCard;

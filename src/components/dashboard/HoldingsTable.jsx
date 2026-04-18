import { useState, useMemo } from 'react';
import { useHarvestContext } from '../../context/HarvestContext';
import styles from './HoldingsTable.module.css';

const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 6 }).format(val);

const formatCrypto = (val) => new Intl.NumberFormat('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 8 }).format(val);

const HoldingsTable = () => {
  const { holdings, selectedIds, toggleSelection, toggleAll } = useHarvestContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSelectAll = (e) => {
    const isChecked = e.target.checked;
    toggleAll(holdings.map(h => h.id), isChecked);
  };

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedHoldings = useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  if (!holdings?.length) return null;

  const visibleHoldings = isExpanded ? sortedHoldings : sortedHoldings.slice(0, 4);
  const allSelected = holdings.length > 0 && selectedIds.size === holdings.length;
  const partiallySelected = selectedIds.size > 0 && selectedIds.size < holdings.length;

  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableHeader}>
        <h3 className={styles.title}>Your Holdings</h3>
        <span className={styles.selectedCount}>{holdings.length} Assets Found</span>
      </div>
      <div className={styles.tableWrapper} style={{ overflowX: 'auto' }}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={`${styles.th} ${styles.thCheckbox}`}>
                <input 
                  type="checkbox" 
                  checked={allSelected} 
                  ref={input => { if (input) input.indeterminate = partiallySelected; }}
                  onChange={handleSelectAll}
                  className={styles.checkbox}
                />
              </th>
              <th className={styles.th} style={{ textAlign: 'left' }}>Asset</th>
              <th className={`${styles.th} ${styles.numeric}`}>Holdings</th>
              <th className={`${styles.th} ${styles.numeric}`}>Avg. Buy Price</th>
              <th className={`${styles.th} ${styles.numeric}`}>Current Price</th>
              <th 
                className={`${styles.th} ${styles.numeric} ${styles.thSortable}`} 
                onClick={() => requestSort('stcg')}
              >
                Short-Term Gain
                {sortConfig.key === 'stcg' && (
                  <span className={styles.sortIcon}>
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th className={`${styles.th} ${styles.numeric}`}>Long-Term Gain</th>
              <th className={`${styles.th} ${styles.numeric}`}>Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {visibleHoldings.map((asset) => {
              const checked = selectedIds.has(asset.id);
              
              return (
                <tr key={asset.id} className={`${styles.tr} ${checked ? styles.selectedRow : ''}`}>
                  <td className={`${styles.td} ${styles.tdCheckbox}`}>
                    <input 
                      type="checkbox" 
                      checked={checked} 
                      onChange={() => toggleSelection(asset.id)}
                      className={styles.checkbox}
                    />
                  </td>
                  <td className={`${styles.td} ${styles.tdLeft}`}>
                    <div className={styles.assetInfo}>
                      {asset.logo && <img src={asset.logo} alt={asset.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />}
                      <div className={styles.assetDetails}>
                        <span className={styles.assetSymbol}>{asset.symbol}</span>
                        <span className={styles.assetName}>{asset.name}</span>
                      </div>
                    </div>
                  </td>
                  <td className={`${styles.td} ${styles.value}`}>{formatCrypto(asset.holdings)}</td>
                  <td className={`${styles.td} ${styles.value}`}>{formatCurrency(asset.avgPrice)}</td>
                  <td className={`${styles.td} ${styles.value}`}>{formatCurrency(asset.currentPrice)}</td>
                  <td className={`${styles.td} ${styles.gainLoss} ${asset.stcg >= 0 ? styles.positive : styles.negative}`}>
                    {formatCurrency(asset.stcg)}
                  </td>
                  <td className={`${styles.td} ${styles.gainLoss} ${asset.ltcg >= 0 ? styles.positive : styles.negative}`}>
                    {formatCurrency(asset.ltcg)}
                  </td>
                  <td className={`${styles.td} ${styles.value}`}>{formatCrypto(asset.amountToSell)} {asset.symbol}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {holdings.length > 4 && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem', borderTop: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              background: 'transparent',
              color: 'var(--accent-primary)',
              border: '1px solid var(--accent-primary)',
              padding: '0.5rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {isExpanded ? 'View Less' : `View All Holdings (${holdings.length})`}
          </button>
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;

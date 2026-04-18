import styles from './HarvestingSimulatorCard.module.css';
import { useHarvestContext } from '../../context/HarvestContext';
import { Calculator, Zap, Lightbulb } from 'lucide-react';

const formatCurrency = (val) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(val);

const HarvestingSimulatorCard = () => {
  const { 
    portfolio,
    harvestedIds,
    selectedIds, 
    simulation, 
    taxRateConfig, 
    setTaxRateConfig, 
    harvestSelected,
    setSelectedIds
  } = useHarvestContext();

  // Suggestion Logic
  const unharvestedPortfolio = portfolio.filter(a => !harvestedIds.has(a.id));
  
  const selectedGainAssets = unharvestedPortfolio.filter(a => selectedIds.has(a.id) && (a.qty * a.currentPrice - a.qty * a.avgPrice) > 0);
  
  const unselectedLossAssets = unharvestedPortfolio.filter(a => !selectedIds.has(a.id) && (a.qty * a.currentPrice - a.qty * a.avgPrice) < 0)
    .sort((a,b) => Math.abs(b.qty * b.currentPrice - b.qty * b.avgPrice) - Math.abs(a.qty * a.currentPrice - a.qty * a.avgPrice));

  let suggestions = [];
  if (selectedGainAssets.length > 0 && unselectedLossAssets.length > 0) {
     let lossIndex = 0;
     for (const gainAsset of selectedGainAssets) {
        const gainVal = gainAsset.qty * gainAsset.currentPrice - gainAsset.qty * gainAsset.avgPrice;
        if (lossIndex < unselectedLossAssets.length) {
            const lossAsset = unselectedLossAssets[lossIndex];
            const lossVal = Math.abs(lossAsset.qty * lossAsset.currentPrice - lossAsset.qty * lossAsset.avgPrice);
            suggestions.push({
               id: `sug-${lossAsset.id}-${gainAsset.id}`,
               gainAsset,
               lossAsset,
               text: `Sell ${lossAsset.symbol} to offset gains from ${gainAsset.symbol}.`,
               explanation: `Realizing a loss of ${formatCurrency(lossVal)} from ${lossAsset.symbol} efficiently shelters your ${formatCurrency(gainVal)} gain in ${gainAsset.symbol}.`
            });
            lossIndex++;
        }
     }
  }

  const handleAddSuggestion = (lossAssetId) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      next.add(lossAssetId);
      return next;
    });
  };

  return (
    <div className={`${styles.card} animate-slide-down`}>
      <div className={styles.header}>
        <h3 className={styles.title}>
          <Calculator size={20} color="var(--accent-primary)" />
          Tax Loss Harvesting Simulator
        </h3>
        <p className={styles.subtitle}>
          Select assets from the table to simulate how realizing their gains and losses offsets your taxable capital gains.
        </p>
      </div>

      <div className={styles.settingsRow} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <label htmlFor="taxRateInput" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-secondary)' }}>
          Assumed Tax Rate:
        </label>
        <select 
          id="taxRateInput"
          value={taxRateConfig}
          onChange={(e) => setTaxRateConfig(Number(e.target.value))}
          style={{ padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-surface)' }}
        >
          <option value={0.10}>10%</option>
          <option value={0.15}>15%</option>
          <option value={0.20}>20%</option>
          <option value={0.25}>25%</option>
          <option value={0.30}>30%</option>
        </select>
      </div>

      {selectedIds.size > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: 'var(--radius-lg)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Total Gains Selected</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--status-success)', marginTop: '0.25rem' }}>
                +{formatCurrency(simulation.selectedGains)}
              </div>
            </div>
            
            <div style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: 'var(--radius-lg)' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 600 }}>Total Losses Selected</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--status-danger)', marginTop: '0.25rem' }}>
                -{formatCurrency(simulation.selectedLosses)}
              </div>
            </div>
          </div>

          {suggestions.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', marginTop: '0.25rem' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Lightbulb size={16} color="var(--status-warning)" />
                Intelligent Suggestions
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {suggestions.map(sug => (
                  <div key={sug.id} style={{ background: 'var(--bg-surface-hover)', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--status-warning)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <strong style={{ fontSize: '0.875rem', color: 'var(--text-primary)', display: 'block' }}>{sug.text}</strong>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: '1.4' }}>{sug.explanation}</p>
                      </div>
                      <button 
                        onClick={() => handleAddSuggestion(sug.lossAsset.id)}
                        style={{ background: 'transparent', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '0.25rem 0.5rem', fontSize: '0.75rem', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0 }}
                      >
                        Add to Selection
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ 
            background: 'rgba(37, 99, 235, 0.05)', 
            border: '1px solid rgba(37, 99, 235, 0.2)',
            padding: '1.25rem', 
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '0.5rem'
          }}>
            <div>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                Potential Tax Savings
              </span>
              <div style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                +{formatCurrency(simulation.potentialTaxSavings)}
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                Based on offsetting up to {formatCurrency(simulation.selectedLosses)} in gains.
              </span>
            </div>
            
            <button 
              onClick={harvestSelected}
              style={{
                background: 'var(--accent-primary)',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1.5rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'background 0.2s'
              }}
            >
              <Zap size={18} />
              Execute Harvest
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-tertiary)', background: 'var(--bg-surface-hover)', borderRadius: 'var(--radius-lg)' }}>
          <Calculator size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          Select assets from your portfolio table to preview the simulated tax impact here.
        </div>
      )}
    </div>
  );
};

export default HarvestingSimulatorCard;

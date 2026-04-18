import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { taxRate as defaultTaxRate } from '../data/mockData';
import { portfolioApi } from '../services/api';

const HarvestContext = createContext();

export const useHarvestContext = () => useContext(HarvestContext);

export const HarvestProvider = ({ children }) => {
  const [holdings, setHoldings] = useState([]);
  const [baseCapitalGains, setBaseCapitalGains] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [taxRateConfig, setTaxRateConfig] = useState(defaultTaxRate);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [holdingsData, gainsData] = await Promise.all([
          portfolioApi.fetchHoldings(),
          portfolioApi.fetchCapitalGains()
        ]);
        
        if (mounted) {
          setHoldings(holdingsData);
          setBaseCapitalGains(gainsData);
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || 'An unexpected error occurred while fetching data.');
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const toggleSelection = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = (ids, isChecked) => {
    if (isChecked) {
      setSelectedIds(new Set(ids));
    } else {
      setSelectedIds(new Set());
    }
  };

  // Compute After-Harvesting metrics
  const afterHarvestingMetrics = useMemo(() => {
    if (!baseCapitalGains) return null;

    let additionalStcgProfit = 0;
    let additionalStcgLoss = 0; // Absolute value
    let additionalLtcgProfit = 0;
    let additionalLtcgLoss = 0; // Absolute value

    holdings.forEach(asset => {
      if (selectedIds.has(asset.id)) {
        if (asset.stcg > 0) additionalStcgProfit += asset.stcg;
        if (asset.stcg < 0) additionalStcgLoss += Math.abs(asset.stcg);
        
        if (asset.ltcg > 0) additionalLtcgProfit += asset.ltcg;
        if (asset.ltcg < 0) additionalLtcgLoss += Math.abs(asset.ltcg);
      }
    });

    const newStcgProfit = baseCapitalGains.stcgProfit + additionalStcgProfit;
    const newStcgLoss = baseCapitalGains.stcgLoss + additionalStcgLoss;
    const newLtcgProfit = baseCapitalGains.ltcgProfit + additionalLtcgProfit;
    const newLtcgLoss = baseCapitalGains.ltcgLoss + additionalLtcgLoss;

    const newNetStcg = newStcgProfit - newStcgLoss;
    const newNetLtcg = newLtcgProfit - newLtcgLoss;
    const newNetCapitalGain = newNetStcg + newNetLtcg;

    const baseTaxable = Math.max(0, baseCapitalGains.netCapitalGain);
    const newTaxable = Math.max(0, newNetCapitalGain);
    
    const taxSaved = Math.max(0, (baseTaxable - newTaxable) * taxRateConfig);

    return {
      stcgProfit: newStcgProfit,
      stcgLoss: newStcgLoss,
      ltcgProfit: newLtcgProfit,
      ltcgLoss: newLtcgLoss,
      netStcg: newNetStcg,
      netLtcg: newNetLtcg,
      netCapitalGain: newNetCapitalGain,
      taxSaved,
      harvestedStcgLoss: additionalStcgLoss
    };

  }, [holdings, selectedIds, baseCapitalGains, taxRateConfig]);

  return (
    <HarvestContext.Provider value={{ 
      holdings,
      baseCapitalGains,
      afterHarvestingMetrics,
      loading,
      error,
      selectedIds,
      toggleSelection,
      toggleAll,
      taxRateConfig,
      setTaxRateConfig
    }}>
      {children}
    </HarvestContext.Provider>
  );
};

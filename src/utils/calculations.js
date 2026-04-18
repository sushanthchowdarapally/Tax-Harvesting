export const calculatePortfolioMetrics = (portfolio, harvestedIds, taxRateConfig) => {
  let totalValue = 0;
  let totalCostBasis = 0;
  let totalUnrealizedGain = 0;
  let totalUnrealizedLoss = 0;
  let harvestedLosses = 0;

  portfolio.forEach((asset) => {
    const isHarvested = harvestedIds.has(asset.id);
    const costBasis = asset.qty * asset.avgPrice;
    const currentValue = asset.qty * asset.currentPrice;
    const gainLoss = currentValue - costBasis;

    if (isHarvested) {
      if (gainLoss < 0) harvestedLosses += Math.abs(gainLoss);
      totalValue += currentValue;
      totalCostBasis += currentValue;
    } else {
      totalValue += currentValue;
      totalCostBasis += costBasis;
      if (gainLoss > 0) totalUnrealizedGain += gainLoss;
      if (gainLoss < 0) totalUnrealizedLoss += Math.abs(gainLoss);
    }
  });

  const netUnrealized = totalUnrealizedGain - totalUnrealizedLoss;
  const potentialTaxSavings = totalUnrealizedLoss * taxRateConfig;
  const realizedTaxSavings = harvestedLosses * taxRateConfig;

  return {
    totalValue,
    totalCostBasis,
    totalUnrealizedGain,
    totalUnrealizedLoss,
    netUnrealized,
    potentialTaxSavings,
    realizedTaxSavings,
    harvestedLosses
  };
};

export const calculateSimulation = (portfolio, selectedIds, harvestedIds, taxRateConfig) => {
  let selectedGains = 0;
  let selectedLosses = 0;

  portfolio.forEach(asset => {
    if (selectedIds.has(asset.id) && !harvestedIds.has(asset.id)) {
      const costBasis = asset.qty * asset.avgPrice;
      const currentValue = asset.qty * asset.currentPrice;
      const gainLoss = currentValue - costBasis;

      if (gainLoss > 0) {
        selectedGains += gainLoss;
      } else if (gainLoss < 0) {
        selectedLosses += Math.abs(gainLoss);
      }
    }
  });

  const netCapital = selectedGains - selectedLosses;
  const potentialTaxSavings = selectedLosses * taxRateConfig;
  const simulatedTaxLiability = Math.max(0, netCapital) * taxRateConfig;

  return {
    selectedGains,
    selectedLosses,
    netCapital,
    potentialTaxSavings,
    simulatedTaxLiability
  };
};

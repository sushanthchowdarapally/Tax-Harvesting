import { describe, it, expect } from 'vitest';
import { calculatePortfolioMetrics, calculateSimulation } from './calculations';

describe('Portfolio Calculations', () => {
  const mockPortfolio = [
    { id: 1, qty: 10, avgPrice: 100, currentPrice: 150 }, // $500 gain
    { id: 2, qty: 10, avgPrice: 200, currentPrice: 150 }, // $500 loss
  ];

  it('calculates portfolio metrics correctly without harvested assets', () => {
    const harvestedIds = new Set();
    const metrics = calculatePortfolioMetrics(mockPortfolio, harvestedIds, 0.15);
    
    expect(metrics.totalValue).toBe(3000);
    expect(metrics.totalCostBasis).toBe(3000);
    expect(metrics.totalUnrealizedGain).toBe(500);
    expect(metrics.totalUnrealizedLoss).toBe(500);
    expect(metrics.netUnrealized).toBe(0);
    expect(metrics.potentialTaxSavings).toBe(75);
    expect(metrics.realizedTaxSavings).toBe(0);
  });

  it('calculates portfolio metrics correctly WITH harvested assets', () => {
    // harvest asset 2 (the $500 loss)
    const harvestedIds = new Set([2]);
    const metrics = calculatePortfolioMetrics(mockPortfolio, harvestedIds, 0.15);
    
    expect(metrics.harvestedLosses).toBe(500);
    expect(metrics.realizedTaxSavings).toBe(75);
    expect(metrics.totalCostBasis).toBe(2500); // asset 1 (1000) + asset 2 (1500)
    expect(metrics.totalUnrealizedLoss).toBe(0);
  });
});

describe('Simulation Logic', () => {
  const mockPortfolio = [
    { id: 1, qty: 10, avgPrice: 10, currentPrice: 20 }, // $100 gain
    { id: 2, qty: 10, avgPrice: 30, currentPrice: 20 }, // $100 loss
  ];

  it('simulates specific selected configurations properly', () => {
    const selectedIds = new Set([1, 2]);
    const harvestedIds = new Set();
    const sim = calculateSimulation(mockPortfolio, selectedIds, harvestedIds, 0.20);
    
    expect(sim.selectedGains).toBe(100);
    expect(sim.selectedLosses).toBe(100);
    expect(sim.netCapital).toBe(0);
    expect(sim.potentialTaxSavings).toBe(20);
    expect(sim.simulatedTaxLiability).toBe(0);
  });
});

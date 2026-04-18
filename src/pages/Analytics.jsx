import React from 'react';
import { useHarvestContext } from '../context/HarvestContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const Analytics = () => {
  const { baseCapitalGains, afterHarvestingMetrics, holdings, selectedIds } = useHarvestContext();

  if (!baseCapitalGains || !afterHarvestingMetrics) return null;

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(val);

  const comparisonData = [
    {
      name: 'Pre-Harvesting',
      'Net STCG': baseCapitalGains.netStcg,
      'Net LTCG': baseCapitalGains.netLtcg,
      'Total Realised': baseCapitalGains.netCapitalGain
    },
    {
      name: 'After-Harvesting',
      'Net STCG': afterHarvestingMetrics.netStcg,
      'Net LTCG': afterHarvestingMetrics.netLtcg,
      'Total Realised': afterHarvestingMetrics.netCapitalGain
    }
  ];

  let currentCapGains = baseCapitalGains.netCapitalGain;
  let currentTax = Math.max(0, currentCapGains) * 0.30;
  const taxProgressionData = [{ step: 'Base', payableTax: currentTax }];
  
  const selectedAssets = holdings.filter(h => selectedIds.has(h.id));
  
  selectedAssets.forEach((asset) => {
    currentCapGains += asset.stcg;
    const simulatedTax = Math.max(0, currentCapGains) * 0.30;
    taxProgressionData.push({
       step: asset.symbol,
       payableTax: simulatedTax
    });
  });

  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: 'calc(100vh - 80px)', overflowY: 'auto' }}>
      <header>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>Tax Analytics</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Visualize your capital gains offsetting strategy</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        
        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Harvesting Impact Comparison</h3>
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="Net STCG" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Net LTCG" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Total Realised" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: 'var(--bg-surface)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Payable Tax Reduction via Loss Selloffs</h3>
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={taxProgressionData} margin={{ top: 20, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="step" stroke="var(--text-secondary)" tick={{ fontSize: 12 }} />
                <YAxis stroke="var(--text-secondary)" tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`} />
                <Tooltip 
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="payableTax" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analytics;

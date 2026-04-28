import React, { useMemo, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', 
  '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', 
  '#14b8a6', '#6366f1', '#64748b'
];

export default function ExpenseSummary({ expenses }) {
  const availableMonths = useMemo(() => {
    const months = new Set(expenses.map(e => e.date.substring(0, 7)));
    months.add(new Date().toISOString().slice(0, 7)); // Ensure current month
    return Array.from(months).sort((a, b) => b.localeCompare(a));
  }, [expenses]);
  
  const [selectedMonth, setSelectedMonth] = useState(availableMonths[0]);

  const filteredExpenses = useMemo(() => {
    if (selectedMonth === 'all') return expenses;
    return expenses.filter(e => e.date.startsWith(selectedMonth));
  }, [expenses, selectedMonth]);

  const summaryData = useMemo(() => {
    const totals = filteredExpenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    const totalExpense = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

    return Object.keys(totals).map((cat, index) => {
      const amount = totals[cat];
      return {
        name: cat,
        value: amount,
        percentage: totalExpense > 0 ? ((amount / totalExpense) * 100).toFixed(1) : 0,
        color: COLORS[index % COLORS.length]
      };
    }).sort((a, b) => b.value - a.value); 
  }, [filteredExpenses]);

  const total = useMemo(() => filteredExpenses.reduce((sum, e) => sum + e.amount, 0), [filteredExpenses]);

  const getMonthLabel = (yyyy_mm) => {
    if (yyyy_mm === 'all') return 'All Time';
    const [year, month] = yyyy_mm.split('-');
    const date = new Date(year, parseInt(month) - 1);
    return date.toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  if (expenses.length === 0) {
    return (
      <div className="glass-panel text-center animate-fade-in" style={{ padding: '3rem' }}>
        <p className="text-secondary">No data available for summary.</p>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px', borderRadius: '8px' }}>
          <p className="font-semibold">{payload[0].name}</p>
          <p>฿ {payload[0].value.toLocaleString()}</p>
          <p className="text-secondary">{payload[0].payload.percentage}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
      <div className="flex justify-between items-center mb-4" style={{ marginBottom: '2rem' }}>
        <div className="flex items-center gap-4" style={{ gap: '1rem' }}>
          <h2 className="text-2xl">Dashboard Summary</h2>
          <select 
            className="form-control" 
            style={{ width: 'auto', padding: '0.4rem 1rem', fontSize: '0.9rem' }}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            <option value="all">All Time</option>
            {availableMonths.map(m => (
              <option key={m} value={m}>{getMonthLabel(m)}</option>
            ))}
          </select>
        </div>
        <div className="text-right">
          <p className="text-sm text-secondary">Total Expenses</p>
          <p className="text-2xl font-bold text-gradient">฿ {total.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2">
        {/* Chart Section */}
        <div style={{ height: '300px', width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={summaryData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {summaryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Breakdown List */}
        <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
          <h3 style={{ marginBottom: '1rem' }} className="text-lg text-secondary">Category Breakdown</h3>
          <div className="flex" style={{ flexDirection: 'column', gap: '0.75rem' }}>
            {summaryData.map(item => (
              <div 
                key={item.name} 
                className="flex items-center justify-between"
                style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '6px' }}
              >
                <div className="flex items-center gap-2" style={{ gap: '0.75rem' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }} />
                  <span className="font-medium">{item.name}</span>
                </div>
                <div className="text-right">
                  <div className="font-semibold">฿ {item.value.toLocaleString()}</div>
                  <div className="text-sm text-secondary">{item.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

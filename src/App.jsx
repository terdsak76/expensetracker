import React, { useState, useEffect } from 'react';
import { Wallet, PieChart, Download } from 'lucide-react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';
import { getExpenses, saveExpenses } from './utils/storage';
import { exportToCSV } from './utils/export';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [activeTab, setActiveTab] = useState('entry'); // 'entry' | 'summary'

  // Load purely on mount
  useEffect(() => {
    const saved = getExpenses();
    setExpenses(saved);
  }, []);

  // Save whenever expenses change
  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const handleAddExpense = (newExpense) => {
    setExpenses(prev => [...prev, newExpense]);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const handleExport = () => {
    exportToCSV(expenses);
  };

  return (
    <div className="container">
      {/* Header */}
      <header className="main-header">
        <div className="flex items-center gap-4 text-2xl font-bold">
          <Wallet className="text-primary" size={32} />
          <span className="text-gradient">ExpenseFlow</span>
        </div>
        <button className="btn btn-secondary" onClick={handleExport}>
          <Download size={16} />
          Export CSV
        </button>
      </header>

      {/* Tabs Navigation */}
      <div className="tabs w-full">
        <div 
          className={`tab ${activeTab === 'entry' ? 'active' : ''}`}
          onClick={() => setActiveTab('entry')}
        >
          <div className="flex items-center justify-center gap-2" style={{ gap: '0.5rem' }}>
            <Wallet size={18} /> Data Entry
          </div>
        </div>
        <div 
          className={`tab ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          <div className="flex items-center justify-center gap-2" style={{ gap: '0.5rem' }}>
            <PieChart size={18} /> Summary Dashboard
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main>
        {activeTab === 'entry' ? (
          <div className="grid gap-8" style={{ gap: '2rem' }}>
            <ExpenseForm onAddExpense={handleAddExpense} />
            <ExpenseList expenses={expenses} onDelete={handleDeleteExpense} />
          </div>
        ) : (
          <ExpenseSummary expenses={expenses} />
        )}
      </main>
    </div>
  );
}

export default App;

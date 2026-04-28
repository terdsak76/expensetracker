import React from 'react';
import { Tag, Calendar, Trash2 } from 'lucide-react';

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="glass-panel text-center animate-fade-in" style={{ padding: '3rem' }}>
        <p className="text-secondary">No expenses added yet. Start by creating a new entry.</p>
      </div>
    );
  }

  // Sort expenses by date descending
  const sortedExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', maxHeight: '500px', overflowY: 'auto' }}>
      <h3 style={{ marginBottom: '1.5rem' }}>Recent Expenses</h3>
      <div className="flex" style={{ flexDirection: 'column', gap: '1rem' }}>
        {sortedExpenses.map((expense) => (
          <div 
            key={expense.id} 
            className="flex items-center justify-between"
            style={{ 
              padding: '1rem', 
              background: 'rgba(255, 255, 255, 0.03)', 
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.05)'
            }}
          >
            <div>
              <div className="flex items-center gap-2 mb-4" style={{ marginBottom: '0.25rem' }}>
                <span className="font-semibold text-lg">฿ {expense.amount.toLocaleString()}</span>
                {expense.description && (
                  <span className="text-secondary">— {expense.description}</span>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-secondary">
                <span className="flex items-center gap-2" style={{ gap: '0.25rem' }}>
                  <Tag size={14} /> {expense.category}
                </span>
                <span className="flex items-center gap-2" style={{ gap: '0.25rem' }}>
                  <Calendar size={14} /> {expense.date}
                </span>
              </div>
            </div>
            
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.5rem' }}
              onClick={() => onDelete(expense.id)}
              title="Delete Expense"
            >
              <Trash2 size={16} className="text-danger" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

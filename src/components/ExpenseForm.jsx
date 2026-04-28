import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export const CATEGORIES = [
  'Eat out', 'Grocery', 'Utilities', 'Transport', 
  'Travel', 'Shopping', 'Health', 'Family', 
  'Entertainment', 'Business', 'Others'
];

export default function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState({
    amount: '',
    category: CATEGORIES[0],
    date: new Date().toISOString().slice(0, 10),
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || isNaN(formData.amount) || Number(formData.amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    onAddExpense({
      ...formData,
      amount: Number(formData.amount),
      id: crypto.randomUUID()
    });

    // Reset part of form
    setFormData(prev => ({
      ...prev,
      amount: '',
      description: ''
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <PlusCircle className="text-primary" />
        Add New Expense
      </h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-2">
        <div className="form-group">
          <label className="form-label" htmlFor="amount">Amount (Baht)</label>
          <input
            id="amount"
            name="amount"
            type="number"
            className="form-control"
            placeholder="e.g. 150"
            value={formData.amount}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="category">Category</label>
          <select 
            id="category" 
            name="category" 
            className="form-control" 
            value={formData.category} 
            onChange={handleChange}
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            className="form-control"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="description">Note / Description</label>
          <input
            id="description"
            name="description"
            type="text"
            className="form-control"
            placeholder="What was this for?"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div style={{ gridColumn: '1 / -1', marginTop: '1rem', textAlign: 'right' }}>
          <button type="submit" className="btn btn-primary w-full">
            <PlusCircle size={18} />
            Add Expense
          </button>
        </div>
      </form>
    </div>
  );
}

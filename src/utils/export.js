export const exportToCSV = (expenses) => {
  if (!expenses || expenses.length === 0) {
    alert("No expenses to export.");
    return;
  }

  // Define headers based on expense fields
  const headers = ['Date', 'Category', 'Description', 'Amount (Baht)'];
  
  // Format data
  const rows = expenses.map(expense => [
    expense.date,
    expense.category,
    `"${expense.description.replace(/"/g, '""')}"`, // escape double quotes
    expense.amount
  ]);

  // Combine headers and rows
  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

  // Trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `expense_tracker_export_${new Date().toISOString().slice(0, 10)}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

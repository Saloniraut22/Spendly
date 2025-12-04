// Format currency
export const formatCurrency = (amount) => {
  return `$${parseFloat(amount).toFixed(2)}`;
};

// Format date
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

// Get month name
export const getMonthName = (date = new Date()) => {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0;
  return ((value / total) * 100).toFixed(1);
};

// Get expenses for current month
export const getMonthlyExpenses = (expenses) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    );
  });
};

// Group expenses by category
export const groupByCategory = (expenses) => {
  return expenses.reduce((acc, expense) => {
    const category = expense.category || 'other';
    if (!acc[category]) {
      acc[category] = { total: 0, count: 0, expenses: [] };
    }
    acc[category].total += expense.amount;
    acc[category].count += 1;
    acc[category].expenses.push(expense);
    return acc;
  }, {});
};

// Calculate compound interest
export const calculateCompoundInterest = (
  principal,
  monthlyContribution,
  years,
  annualRate = 7
) => {
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;

  // Future value of initial principal
  const fvPrincipal = principal * Math.pow(1 + monthlyRate, months);

  // Future value of monthly contributions (annuity)
  const fvContributions =
    monthlyContribution * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);

  return fvPrincipal + fvContributions;
};

// Get spending trend data for charts
export const getSpendingTrend = (expenses, days = 7) => {
  const trend = [];
  const now = new Date();

  // Start from today (i = 0) and go backwards (i++), so most recent is first
  for (let i = 0; i < days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    date.setHours(0, 0, 0, 0);

    const dayExpenses = expenses.filter((exp) => {
      const expDate = new Date(exp.date);
      expDate.setHours(0, 0, 0, 0);
      return expDate.getTime() === date.getTime();
    });

    const total = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    trend.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: total,
    });
  }

  return trend;
};


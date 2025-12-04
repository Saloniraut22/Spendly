// Import API key from local config (gitignored)
let GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE'; // Placeholder

try {
  const localConfig = require('./config.local.js');
  GEMINI_API_KEY = localConfig.GEMINI_API_KEY;
} catch (error) {
  console.warn('⚠️ config.local.js not found. Please create it from config.local.example.js');
}

// Google Gemini Configuration
export const GEMINI_CONFIG = {
  apiKey: GEMINI_API_KEY,
  model: 'gemini-2.5-flash', // Latest flash model
};

// Expense Categories
export const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Food & Dining', icon: '🍔', color: '#FF5252' },
  { id: 'transport', name: 'Transportation', icon: '🚗', color: '#4834D4' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️', color: '#E056FD' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#F9CA24' },
  { id: 'bills', name: 'Bills & Utilities', icon: '💡', color: '#6AB04C' },
  { id: 'health', name: 'Healthcare', icon: '⚕️', color: '#EB4D4B' },
  { id: 'education', name: 'Education', icon: '📚', color: '#686DE0' },
  { id: 'other', name: 'Other', icon: '📌', color: '#95AFC0' },
];

// Budget Tips
export const SAVINGS_TIPS = [
  'Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings',
  'Set up automatic transfers to your savings account',
  'Track your spending for 30 days to identify patterns',
  'Cancel unused subscriptions',
  'Cook at home more often to save on dining expenses',
];


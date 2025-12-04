import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  EXPENSES: '@expenses',
  BUDGET: '@budget',
  SAVINGS_GOAL: '@savings_goal',
  INCOME: '@income',
  USER_PROFILE: '@user_profile',
};

// Expenses
export const saveExpense = async (expense) => {
  try {
    const expenses = await getExpenses();
    const newExpense = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...expense,
    };
    expenses.push(newExpense);
    await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(expenses));
    return newExpense;
  } catch (error) {
    console.error('Error saving expense:', error);
    throw error;
  }
};

export const getExpenses = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.EXPENSES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting expenses:', error);
    return [];
  }
};

export const deleteExpense = async (id) => {
  try {
    const expenses = await getExpenses();
    const filtered = expenses.filter((exp) => exp.id !== id);
    await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting expense:', error);
    throw error;
  }
};

// Budget
export const saveBudget = async (budget) => {
  try {
    await AsyncStorage.setItem(KEYS.BUDGET, JSON.stringify(budget));
  } catch (error) {
    console.error('Error saving budget:', error);
    throw error;
  }
};

export const getBudget = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.BUDGET);
    return data ? JSON.parse(data) : { monthly: 1000 };
  } catch (error) {
    console.error('Error getting budget:', error);
    return { monthly: 1000 };
  }
};

// Savings Goal
export const saveSavingsGoal = async (goal) => {
  try {
    await AsyncStorage.setItem(KEYS.SAVINGS_GOAL, JSON.stringify(goal));
  } catch (error) {
    console.error('Error saving goal:', error);
    throw error;
  }
};

export const getSavingsGoal = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.SAVINGS_GOAL);
    return data ? JSON.parse(data) : { target: 5000, current: 0 };
  } catch (error) {
    console.error('Error getting goal:', error);
    return { target: 5000, current: 0 };
  }
};

// Income
export const saveIncome = async (income) => {
  try {
    await AsyncStorage.setItem(KEYS.INCOME, JSON.stringify(income));
  } catch (error) {
    console.error('Error saving income:', error);
    throw error;
  }
};

export const getIncome = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.INCOME);
    return data ? JSON.parse(data) : { monthly: 2000 };
  } catch (error) {
    console.error('Error getting income:', error);
    return { monthly: 2000 };
  }
};

// User Profile
export const saveUserProfile = async (profile) => {
  try {
    await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
};

export const getUserProfile = async () => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : { name: 'there' };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return { name: 'there' };
  }
};

// Clear all data (for new user signup)
export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([
      KEYS.EXPENSES,
      KEYS.BUDGET,
      KEYS.SAVINGS_GOAL,
      KEYS.INCOME,
    ]);
    console.log('All data cleared for new user');
  } catch (error) {
    console.error('Error clearing data:', error);
    throw error;
  }
};


import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import Colors from '../constants/Colors';
import { getExpenses, getBudget, getIncome, getSavingsGoal, getUserProfile } from '../services/storage';
import { formatCurrency, getMonthlyExpenses, getSpendingTrend } from '../utils/helpers';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState({ monthly: 0 });
  const [income, setIncome] = useState({ monthly: 0 });
  const [savingsGoal, setSavingsGoal] = useState({ target: 0, current: 0 });
  const [userProfile, setUserProfile] = useState({ name: 'there' });
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    try {
      const [expensesData, budgetData, incomeData, goalData, profileData] = await Promise.all([
        getExpenses(),
        getBudget(),
        getIncome(),
        getSavingsGoal(),
        getUserProfile(),
      ]);
      setExpenses(expensesData);
      setBudget(budgetData);
      setIncome(incomeData);
      setSavingsGoal(goalData);
      setUserProfile(profileData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const monthlyExpenses = getMonthlyExpenses(expenses);
  const totalSpent = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remainingBudget = budget.monthly - totalSpent;
  const budgetProgress = budget.monthly > 0 ? totalSpent / budget.monthly : 0;
  const savingsProgress = savingsGoal.target > 0 ? savingsGoal.current / savingsGoal.target : 0;

  const spendingTrend = getSpendingTrend(expenses, 7);

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getInitials = () => {
    if (!userProfile.name) return '?';
    const names = userProfile.name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return userProfile.name.substring(0, 2).toUpperCase();
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header Card */}
      <LinearGradient colors={[Colors.primary, '#8B7FFF']} style={styles.headerCard}>
        {/* Profile Icon */}
        <TouchableOpacity 
          style={styles.profileButton} 
          onPress={() => navigation.navigate('Profile')}
        >
          <View style={styles.profileCircle}>
            <Text style={styles.profileInitials}>{getInitials()}</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.greeting}>{getGreeting()}, {userProfile.name}!</Text>
        <Text style={styles.headerTitle}>Your Financial Overview</Text>
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Available to Spend</Text>
          <Text style={styles.balanceAmount}>
            {formatCurrency(remainingBudget > 0 ? remainingBudget : 0)}
          </Text>
          <Text style={styles.balanceSubtext}>
            of {formatCurrency(budget.monthly)} budget this month
          </Text>
        </View>
      </LinearGradient>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💰</Text>
          <Text style={styles.statLabel}>Income</Text>
          <Text style={styles.statValue}>{formatCurrency(income.monthly)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💸</Text>
          <Text style={styles.statLabel}>Spent</Text>
          <Text style={[styles.statValue, { color: Colors.expense }]}>
            {formatCurrency(totalSpent)}
          </Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>🎯</Text>
          <Text style={styles.statLabel}>Savings Goal</Text>
          <Text style={styles.statValue}>{Math.round(savingsProgress * 100)}%</Text>
        </View>
      </View>

      {/* Budget Progress */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Budget Status</Text>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${Math.min(budgetProgress * 100, 100)}%`,
                  backgroundColor:
                    budgetProgress > 0.9 ? Colors.error : budgetProgress > 0.7 ? Colors.warning : Colors.success,
                },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {formatCurrency(totalSpent)} / {formatCurrency(budget.monthly)}
          </Text>
        </View>
        {budgetProgress > 0.8 && (
          <Text style={styles.warningText}>
            {budgetProgress >= 1 ? '⚠️ Budget exceeded!' : '⚠️ Approaching budget limit'}
          </Text>
        )}
      </View>

      {/* Spending Trend */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>7-Day Spending Trend</Text>
        {spendingTrend.length > 0 ? (
          spendingTrend.map((item, index) => (
            <View key={index} style={styles.trendItem}>
              <Text style={styles.trendDate}>{item.date}</Text>
              <Text style={styles.trendAmount}>{formatCurrency(item.amount)}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.infoText}>No spending data for the last 7 days</Text>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Actions</Text>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Expenses')}
        >
          <Text style={styles.actionIcon}>➕</Text>
          <Text style={styles.actionText}>Add Expense</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Insights')}
        >
          <Text style={styles.actionIcon}>📊</Text>
          <Text style={styles.actionText}>View Insights</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Chat')}
        >
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>Ask AI Advisor</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerCard: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 32,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    position: 'relative',
  },
  profileButton: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
  },
  profileCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  profileInitials: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.85)',
    marginBottom: 16,
    fontWeight: '400',
  },
  balanceContainer: {
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  balanceSubtext: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
    marginTop: -24,
  },
  statCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    margin: 16,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 12,
    backgroundColor: Colors.border,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  warningText: {
    fontSize: 14,
    color: Colors.error,
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '500',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  trendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  trendDate: {
    fontSize: 14,
    color: Colors.text,
  },
  trendAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.expense,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  actionIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  actionText: {
    fontSize: 16,
    color: Colors.text,
    fontWeight: '500',
  },
});


import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { PieChart } from 'react-native-chart-kit';
import Colors from '../constants/Colors';
import { EXPENSE_CATEGORIES } from '../constants/config';
import { getExpenses, getBudget, getIncome } from '../services/storage';
import { getFinancialInsights } from '../services/openai';
import {
  formatCurrency,
  getMonthlyExpenses,
  groupByCategory,
  calculatePercentage,
} from '../utils/helpers';

const { width } = Dimensions.get('window');

export default function InsightsScreen() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState({ monthly: 0 });
  const [income, setIncome] = useState({ monthly: 0 });
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    const [expensesData, budgetData, incomeData] = await Promise.all([
      getExpenses(),
      getBudget(),
      getIncome(),
    ]);
    setExpenses(expensesData);
    setBudget(budgetData);
    setIncome(incomeData);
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

  const generateInsights = async () => {
    setLoading(true);
    try {
      const monthlyExpenses = getMonthlyExpenses(expenses);
      const aiInsights = await getFinancialInsights(monthlyExpenses, budget, income);
      setInsights(aiInsights);
    } catch (error) {
      setInsights([{
        icon: '⚠️',
        title: 'Error',
        message: 'Unable to generate insights. Please check your connection.',
        type: 'warning'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const monthlyExpenses = getMonthlyExpenses(expenses);
  const totalSpent = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const categoryData = groupByCategory(monthlyExpenses);

  // Prepare data for pie chart
  const pieChartData = Object.keys(categoryData).map((categoryId) => {
    const category = EXPENSE_CATEGORIES.find((cat) => cat.id === categoryId);
    return {
      name: category?.name || 'Other',
      amount: categoryData[categoryId].total,
      color: category?.color || Colors.textSecondary,
      legendFontColor: Colors.text,
      legendFontSize: 12,
    };
  });

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Financial Insights</Text>
        <Text style={styles.headerSubtitle}>AI-powered analysis of your spending</Text>
      </View>

      {/* Category Breakdown Chart */}
      {pieChartData.length > 0 ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Spending by Category</Text>
          <View style={styles.chartContainer}>
            <PieChart
              data={pieChartData}
              width={width - 64} // Card padding (32) + Margin (32)
              height={220}
              chartConfig={{
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              }}
              accessor="amount"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.emptyText}>No spending data yet</Text>
          <Text style={styles.emptySubtext}>
            Add some expenses to see your spending breakdown
          </Text>
        </View>
      )}

      {/* Category Details */}
      {pieChartData.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Category Breakdown</Text>
          {Object.keys(categoryData)
            .sort((a, b) => categoryData[b].total - categoryData[a].total)
            .map((categoryId) => {
              const category = EXPENSE_CATEGORIES.find((cat) => cat.id === categoryId);
              const data = categoryData[categoryId];
              const percentage = calculatePercentage(data.total, totalSpent);

              return (
                <View key={categoryId} style={styles.categoryRow}>
                  <View style={styles.categoryLeft}>
                    <Text style={styles.categoryIcon}>{category?.icon || '📌'}</Text>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryName}>{category?.name || 'Other'}</Text>
                      <Text style={styles.categoryCount}>{data.count} transactions</Text>
                    </View>
                  </View>
                  <View style={styles.categoryRight}>
                    <Text style={styles.categoryAmount}>{formatCurrency(data.total)}</Text>
                    <Text style={styles.categoryPercentage}>{percentage}%</Text>
                  </View>
                </View>
              );
            })}
        </View>
      )}

      {/* AI Insights */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>💡 AI Financial Advisor</Text>
        {!insights && !loading && (
          <TouchableOpacity style={styles.generateButton} onPress={generateInsights}>
            <Text style={styles.generateButtonText}>Generate Insights</Text>
          </TouchableOpacity>
        )}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.loadingText}>Analyzing your spending patterns...</Text>
          </View>
        )}
        {insights && !loading && Array.isArray(insights) && (
          <View style={styles.insightsContainer}>
            {insights.map((insight, index) => (
              <View key={index} style={[styles.insightCard, styles[`insightCard${insight.type}`]]}>
                <View style={styles.insightHeader}>
                  <Text style={styles.insightIcon}>{insight.icon}</Text>
                  <Text style={styles.insightTitle}>{insight.title}</Text>
                </View>
                <Text style={styles.insightMessage}>{insight.message}</Text>
              </View>
            ))}
            <TouchableOpacity
              style={[styles.generateButton, styles.regenerateButton]}
              onPress={generateInsights}
            >
              <Text style={styles.generateButtonText}>↻ Refresh Insights</Text>
            </TouchableOpacity>
          </View>
        )}
        {insights && (
          <Text style={styles.disclaimerText}>
            💡 Tip: These insights are AI-generated. Always consult with a financial advisor
            for major decisions.
          </Text>
        )}
      </View>

      {/* Summary Stats */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>This Month Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Spent</Text>
          <Text style={[styles.summaryValue, { color: Colors.expense }]}>
            {formatCurrency(totalSpent)}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Budget Remaining</Text>
          <Text
            style={[
              styles.summaryValue,
              { color: budget.monthly - totalSpent > 0 ? Colors.success : Colors.error },
            ]}
          >
            {formatCurrency(Math.max(0, budget.monthly - totalSpent))}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Average per Day</Text>
          <Text style={styles.summaryValue}>
            {formatCurrency(totalSpent / new Date().getDate())}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.primary,
    padding: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    margin: 16,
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
  emptyText: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    padding: 20,
  },
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  categoryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
  },
  categoryCount: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  categoryRight: {
    alignItems: 'flex-end',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  categoryPercentage: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  generateButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  regenerateButton: {
    marginTop: 16,
  },
  generateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 12,
  },
  insightsContainer: {
    marginTop: 10,
  },
  insightCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  insightCardpositive: {
    backgroundColor: 'rgba(76, 205, 196, 0.1)',
    borderColor: 'rgba(76, 205, 196, 0.3)',
  },
  insightCardwarning: {
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  insightCardinfo: {
    backgroundColor: 'rgba(102, 126, 234, 0.1)',
    borderColor: 'rgba(102, 126, 234, 0.3)',
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  insightIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  insightTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    flex: 1,
  },
  insightMessage: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  disclaimerText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 16,
    fontStyle: 'italic',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  summaryLabel: {
    fontSize: 16,
    color: Colors.text,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
});


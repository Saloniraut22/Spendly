import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Colors from '../constants/Colors';
import { saveBudget, getBudget, saveIncome, getIncome, saveSavingsGoal, getSavingsGoal } from '../services/storage';
import { initializeOpenAI } from '../services/openai';
import { formatCurrency, calculateCompoundInterest } from '../utils/helpers';

export default function SettingsScreen() {
  const [budget, setBudget] = useState('');
  const [income, setIncome] = useState('');
  const [savingsTarget, setSavingsTarget] = useState('');
  const [currentSavings, setCurrentSavings] = useState('');
  const [monthlyContribution, setMonthlyContribution] = useState('100');
  const [years, setYears] = useState('5');
  const [apr, setApr] = useState('7');

  useEffect(() => {
    loadSettings();
    // Trigger model list check
    initializeOpenAI();
  }, []);

  const loadSettings = async () => {
    const [budgetData, incomeData, goalData] = await Promise.all([
      getBudget(),
      getIncome(),
      getSavingsGoal(),
    ]);
    setBudget(budgetData.monthly.toString());
    setIncome(incomeData.monthly.toString());
    setSavingsTarget(goalData.target.toString());
    setCurrentSavings(goalData.current.toString());
  };

  const handleSaveSettings = async () => {
    try {
      await saveBudget({ monthly: parseFloat(budget) || 1000 });
      await saveIncome({ monthly: parseFloat(income) || 2000 });
      await saveSavingsGoal({
        target: parseFloat(savingsTarget) || 5000,
        current: parseFloat(currentSavings) || 0,
      });

      Alert.alert('Success', 'Settings saved successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save settings');
    }
  };

  const futureValue = calculateCompoundInterest(
    parseFloat(currentSavings) || 0,
    parseFloat(monthlyContribution) || 0,
    parseFloat(years) || 1,
    parseFloat(apr) || 7
  );

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSubtitle}>Configure your financial goals</Text>
      </View>

      {/* Budget Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Budget & Income</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Monthly Budget</Text>
          <TextInput
            style={styles.input}
            placeholder="1000"
            keyboardType="decimal-pad"
            value={budget}
            onChangeText={setBudget}
          />
          <Text style={styles.inputHelper}>How much do you plan to spend per month?</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Monthly Income</Text>
          <TextInput
            style={styles.input}
            placeholder="2000"
            keyboardType="decimal-pad"
            value={income}
            onChangeText={setIncome}
          />
          <Text style={styles.inputHelper}>Your total monthly income</Text>
        </View>
      </View>

      {/* Savings Goals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Savings Goal</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Savings Target</Text>
          <TextInput
            style={styles.input}
            placeholder="5000"
            keyboardType="decimal-pad"
            value={savingsTarget}
            onChangeText={setSavingsTarget}
          />
          <Text style={styles.inputHelper}>Your savings goal amount</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Current Savings</Text>
          <TextInput
            style={styles.input}
            placeholder="0"
            keyboardType="decimal-pad"
            value={currentSavings}
            onChangeText={setCurrentSavings}
          />
          <Text style={styles.inputHelper}>How much you've saved so far</Text>
        </View>

        {parseFloat(savingsTarget) > 0 && (
          <View style={styles.progressCard}>
            <Text style={styles.progressLabel}>Progress to Goal</Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${Math.min((parseFloat(currentSavings) / parseFloat(savingsTarget)) * 100, 100)}%`,
                  },
                ]}
              />
            </View>
            <Text style={styles.progressText}>
              {formatCurrency(parseFloat(currentSavings) || 0)} / {formatCurrency(parseFloat(savingsTarget))}
            </Text>
          </View>
        )}
      </View>

      {/* Saving Calculator */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saving Calculator</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Monthly Contribution</Text>
          <TextInput
            style={styles.input}
            placeholder="100"
            keyboardType="decimal-pad"
            value={monthlyContribution}
            onChangeText={setMonthlyContribution}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Number of Years</Text>
          <TextInput
            style={styles.input}
            placeholder="5"
            keyboardType="decimal-pad"
            value={years}
            onChangeText={setYears}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Annual Return Rate (%)</Text>
          <TextInput
            style={styles.input}
            placeholder="7"
            keyboardType="decimal-pad"
            value={apr}
            onChangeText={setApr}
          />
          <Text style={styles.inputHelper}>Expected annual return percentage (default: 7%)</Text>
        </View>

        <View style={styles.compoundCard}>
          <Text style={styles.compoundLabel}>Future Value ({parseFloat(apr) || 7}% annual return)</Text>
          <Text style={styles.compoundValue}>{formatCurrency(futureValue)}</Text>
          <Text style={styles.compoundHelper}>
            Starting with {formatCurrency(parseFloat(currentSavings) || 0)}, saving{' '}
            {formatCurrency(parseFloat(monthlyContribution) || 0)}/month for {years} years
          </Text>
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSaveSettings}>
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Your data is stored locally on your device
        </Text>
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
  section: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 20,
    margin: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  inputHelper: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  progressCard: {
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  progressLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  progressBar: {
    height: 12,
    backgroundColor: Colors.border,
    borderRadius: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.success,
    borderRadius: 6,
  },
  progressText: {
    fontSize: 14,
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  compoundCard: {
    backgroundColor: Colors.primary,
    padding: 20,
    borderRadius: 12,
    marginTop: 8,
  },
  compoundLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 8,
  },
  compoundValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  compoundHelper: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 12,
    margin: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  footer: {
    padding: 24,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});


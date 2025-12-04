# 💰 Personal Finance Assistant

An AI-powered personal finance mobile app that helps users save money by analyzing spending habits, generating insights, and showing the power of compounding through interactive visuals.

## ✨ Features

- **📊 Dashboard Overview**: See your financial status at a glance with budget tracking and spending trends
- **💸 Expense Tracking**: Easy-to-use expense logging with category organization
- **🤖 AI-Powered Insights**: Get personalized financial advice using Google's Gemini AI
- **💬 Chat with AI Advisor**: Ask questions about budgeting, saving, and investing
- **📈 Data Visualizations**: Interactive charts showing spending breakdown and trends
- **🎯 Savings Goals**: Set and track progress toward your financial goals
- **💹 Saving Calculator**: See how your savings can grow over time
- **⚙️ Customizable Settings**: Set your budget, income, and savings targets

## 🎯 Target Audience

Students and young professionals (18-24) who want to:
- Better understand their spending habits
- Save money consistently
- Learn about personal finance
- Get actionable financial advice

## 🛠️ Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform
- **Google Gemini API**: AI-powered insights and chat
- **React Navigation**: App navigation
- **React Native Chart Kit**: Data visualizations
- **AsyncStorage**: Local data persistence

## 📱 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your phone (iOS/Android)
- Google Gemini API key (for AI features)

### Setup Steps

1. **Clone or navigate to the project**:
   ```bash
   cd personal-finance-app
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   ```

3. **Configure Google Gemini API Key**:
   - Option 1: Open `constants/config.js` and add your API key:
     ```javascript
     export const OPENAI_CONFIG = {
       apiKey: 'your-api-key-here',
       // ...
     };
     ```
   - Option 2: Enter your API key in the Settings tab within the app

4. **Start the development server**:
   ```bash
   npm start
   ```

5. **Run on your device**:
   - Install **Expo Go** on your phone
   - Scan the QR code shown in the terminal
   - Or press `i` for iOS simulator, `a` for Android emulator, `w` for web

## 🎨 App Structure

```
personal-finance-app/
├── screens/
│   ├── HomeScreen.js          # Dashboard with overview
│   ├── ExpensesScreen.js      # Add and view expenses
│   ├── InsightsScreen.js      # AI insights and charts
│   ├── ChatScreen.js          # AI chat advisor
│   └── SettingsScreen.js      # Configure app settings
├── services/
│   ├── openai.js              # Google Gemini AI integration
│   └── storage.js             # Local data storage
├── utils/
│   └── helpers.js             # Utility functions
├── constants/
│   ├── Colors.js              # App color scheme
│   └── config.js              # Configuration settings
└── App.js                     # Main navigation setup
```

## 📖 How to Use

### 1. Initial Setup
- Open the **Settings** tab
- Set your monthly income and budget
- Set your savings goal and current savings
- Optionally add your Google Gemini API key

### 2. Track Expenses
- Go to the **Expenses** tab
- Tap the **+** button
- Enter the amount, description, and category
- Tap **Add** to save

### 3. View Insights
- Open the **Insights** tab
- Tap **Generate Insights** to get AI-powered analysis
- View spending breakdown by category
- Check your monthly summary

### 4. Chat with AI
- Go to the **Chat** tab
- Ask questions about:
  - Budgeting strategies
  - Saving tips
  - Investment basics
  - Financial planning
- Get personalized, friendly advice

### 5. Monitor Progress
- Check the **Home** tab daily
- Review your budget status
- Track spending trends
- Monitor savings goal progress

## 🎨 Design Philosophy

- **Simple & Clean**: Minimal UI to reduce financial overwhelm
- **iOS-Inspired**: Modern, familiar design patterns
- **Visual Learning**: Charts and graphs make data easy to understand
- **Encouraging**: Positive, motivating language throughout
- **Mobile-First**: Optimized for on-the-go use

## 🔑 Getting a Google Gemini API Key

1. Visit [aistudio.google.com/api-keys](https://aistudio.google.com/api-keys)
2. Sign in with your Google Account
3. Click "Create API Key"
4. Copy your API key
5. Add it in the Settings tab of the app

**Note**: Google Gemini has a generous free tier. Monitor your usage at [Google AI Studio](https://aistudio.google.com)

## 💡 Tips for Best Experience

1. **Log expenses daily** for accurate tracking
2. **Review insights weekly** to identify spending patterns
3. **Set realistic budgets** that you can actually maintain
4. **Use the chat** to learn about financial concepts
5. **Update your savings** regularly to see progress

## 🚀 Future Enhancements

- [ ] Bank account integration (Plaid)
- [ ] Recurring expense tracking
- [ ] Export data to CSV
- [ ] Dark mode
- [ ] Bill reminders and notifications
- [ ] Multiple savings goals
- [ ] Spending alerts
- [ ] Financial literacy content
- [ ] Social features (compare with friends)
- [ ] Investment tracking

## 📊 Project Rubric Alignment

- **Innovation (2)**: AI-powered financial advisor for young adults
- **Content (2)**: Practical financial insights and education
- **Visuals (3)**: Interactive charts, modern UI, clear data visualization
- **Technology (3)**: React Native, Google Gemini API, data analytics
- **Development (1)**: MVP with core features implemented

## 🐛 Troubleshooting

### AI features not working
- Check your Google Gemini API key in Settings
- Ensure you have an active internet connection
- Verify your API key has sufficient credits

### Data not persisting
- Data is stored locally using AsyncStorage
- Data persists between app sessions
- Uninstalling the app will clear all data

### Charts not displaying
- Ensure you have added some expenses first
- Try refreshing the screen (pull down)

## 📝 License

MIT License - Feel free to use this project for learning or as a starting point for your own finance app!

## 🙏 Acknowledgments

- Google for Gemini API
- Expo team for the amazing development platform
- React Native community

---

Built with ❤️ for financial wellness and literacy

**Target Users**: Students & young professionals (18-24)
**Goal**: Make personal finance approachable and actionable


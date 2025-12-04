# 🚀 Quick Start Guide - Personal Finance App

## ✅ Your App is Ready!

The Personal Finance App has been successfully built and is ready to run!

## 📱 Running the App

### Option 1: On Your Phone (Recommended)

1. Make sure the Expo server is running:
   ```bash
   cd /Users/shubhamvartak/Desktop/personal-finance-app
   npm start
   ```

2. Open **Expo Go** on your phone

3. Scan the QR code or enter the URL manually:
   - Your Mac IP: `192.168.1.166`
   - URL to enter: `exp://192.168.1.166:8081`

### Option 2: Web Browser

```bash
cd /Users/shubhamvartak/Desktop/personal-finance-app
npm run web
```

### Option 3: iOS Simulator / Android Emulator

Press `i` for iOS or `a` for Android in the terminal where Expo is running.

## 🎯 First Steps in the App

### 1. Configure Settings (Settings Tab ⚙️)
   - Set your monthly income (e.g., $2000)
   - Set your monthly budget (e.g., $1500)
   - Set your savings goal (e.g., $5000)
   - Enter current savings (e.g., $500)
   - **Add your OpenAI API key** (for AI features)

### 2. Add Expenses (Expenses Tab 💸)
   - Tap the **+** button
   - Enter amount
   - Choose category
   - Add description (optional)

### 3. View Insights (Insights Tab 📊)
   - See spending breakdown by category
   - Tap **Generate Insights** for AI analysis
   - View monthly summary

### 4. Chat with AI (Chat Tab 💬)
   - Ask financial questions
   - Get personalized advice
   - Learn about budgeting, saving, investing

### 5. Monitor Dashboard (Home Tab 🏠)
   - Check budget status
   - View spending trends
   - Track savings progress

## 🔑 Getting OpenAI API Key

**Important**: For AI features to work, you need an OpenAI API key.

1. Go to: [https://platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to **API Keys**
4. Click **Create new secret key**
5. Copy the key
6. Paste it in the app's **Settings** tab

**Cost**: OpenAI charges per API call. The gpt-4o-mini model is very affordable (~$0.15 per million tokens).

### Alternative: Hardcode API Key

If you prefer, edit `constants/config.js`:

```javascript
export const OPENAI_CONFIG = {
  apiKey: 'sk-your-actual-api-key-here', // Replace this
  model: 'gpt-4o-mini',
  maxTokens: 500,
};
```

## 🎨 Features Overview

| Feature | Description |
|---------|-------------|
| **Dashboard** | Financial overview with charts and quick stats |
| **Expenses** | Easy expense tracking with categories |
| **Insights** | AI-powered spending analysis with pie charts |
| **Chat** | Conversational AI financial advisor |
| **Settings** | Configure budget, income, goals, and API key |
| **Compound Calculator** | See how savings grow over time |

## 📊 App Structure

```
Home Screen → Budget status, spending trends, quick actions
Expenses → Add/view expenses, organized by category
Insights → Spending breakdown, AI analysis, monthly stats
Chat → Ask AI questions, get financial advice
Settings → Configure everything, compound calculator
```

## 💡 Pro Tips

1. **Add expenses daily** for accurate tracking
2. **Review insights weekly** to spot patterns
3. **Set realistic budgets** you can maintain
4. **Use the chat** to learn financial concepts
5. **Try the compound calculator** to stay motivated

## 🐛 Troubleshooting

### App won't start
```bash
cd /Users/shubhamvartak/Desktop/personal-finance-app
pkill -f "expo start"
npm start
```

### AI features not working
- Check API key in Settings
- Verify internet connection
- Ensure API key has credits

### Data disappeared
- Data is stored locally
- Uninstalling app clears data
- Restart the app to reload data

## 📁 Project Files

- **App.js** - Main navigation
- **screens/** - All app screens
- **services/openai.js** - AI integration
- **services/storage.js** - Data persistence
- **constants/config.js** - App configuration
- **utils/helpers.js** - Utility functions

## 🚀 Next Steps

1. **Test the app** - Add some sample expenses
2. **Get API key** - Enable AI features
3. **Customize** - Adjust colors in `constants/Colors.js`
4. **Share** - Show it to friends for feedback
5. **Iterate** - Add features you need

## 📚 Documentation

Full documentation in `README.md`

---

**Built for**: Students & young professionals (18-24)  
**Tech Stack**: React Native, Expo, OpenAI API  
**Storage**: Local (AsyncStorage)  
**Platform**: iOS, Android, Web

Enjoy your Personal Finance Assistant! 💰✨


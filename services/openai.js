import { GEMINI_CONFIG } from '../constants/config';

let apiKey = GEMINI_CONFIG.apiKey;

// Initialize Gemini client
export const initializeOpenAI = (newApiKey) => {
  try {
    apiKey = newApiKey || GEMINI_CONFIG.apiKey;
    return true;
  } catch (error) {
    console.error('Error initializing Gemini:', error);
    return false;
  }
};

// Helper function to call Gemini API
const callGemini = async (prompt, temperature = 0.7) => {
  try {
    console.log('Calling Gemini API with model:', GEMINI_CONFIG.model);
    console.log('Prompt:', prompt);
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_CONFIG.model}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: temperature,
            maxOutputTokens: 2000, // Increased for thinking models
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Gemini API Error Response:', JSON.stringify(errorData, null, 2));
      throw new Error(`API error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('Gemini API Success Response:', JSON.stringify(data, null, 2));
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      console.error('Unexpected Gemini response structure:', JSON.stringify(data, null, 2));
      throw new Error('No response candidates returned from Gemini API');
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API Exception:', error);
    throw error;
  }
};

// Get financial insights based on expenses
export const getFinancialInsights = async (expenses, budget, income) => {
  try {
    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const categoryBreakdown = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    const prompt = `Analyze this spending data and provide 3 short, punchy financial insights for a young professional.
    
    Data:
    - Income: $${income.monthly}/month
    - Budget: $${budget.monthly}/month
    - Total Spent: $${totalSpent.toFixed(2)}
    - Breakdown: ${JSON.stringify(categoryBreakdown)}

    Return ONLY a JSON array with 3 objects. No markdown formatting. Each object must have:
    - "icon": A relevant emoji (e.g., 🏆, ⚠️, 💡)
    - "title": A short, catchy headline (max 5 words)
    - "message": A brief, friendly explanation (max 2 sentences)
    - "type": One of "positive", "warning", or "info"`;

    const response = await callGemini(prompt, 0.7);
    
    // Parse the JSON response
    try {
      const cleanResponse = response.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(cleanResponse);
    } catch (e) {
      console.error('Error parsing insights JSON:', e);
      return [
        {
          icon: '🤖',
          title: 'Analysis Complete',
          message: response,
          type: 'info'
        }
      ];
    }
  } catch (error) {
    console.error('Error getting insights:', error);
    return [{
      icon: '⚠️',
      title: 'Connection Error',
      message: 'Unable to generate insights at this time. Please try again later.',
      type: 'warning'
    }];
  }
};

// Chat with AI assistant
export const chatWithAssistant = async (userMessage, conversationHistory = []) => {
  try {
    // Build conversation context for Gemini
    let conversationContext = 'You are a helpful, friendly financial advisor for young professionals (18-24). Provide clear, practical advice about budgeting, saving, investing, and financial planning. Keep responses concise and encouraging.\n\n';
    
    // Add conversation history
    conversationHistory.forEach((msg) => {
      if (msg.role === 'user') {
        conversationContext += `User: ${msg.content}\n`;
      } else if (msg.role === 'assistant') {
        conversationContext += `Assistant: ${msg.content}\n`;
      }
    });
    
    conversationContext += `User: ${userMessage}\nAssistant:`;

    const response = await callGemini(conversationContext, 0.7);
    return response;
  } catch (error) {
    console.error('Error in chat:', error);
    return 'I apologize, but I\'m having trouble connecting right now. Please check your internet connection and API key.';
  }
};

// Calculate compound interest projections
export const getCompoundingAdvice = async (principal, monthlyContribution, years, rate = 7) => {
  const futureValue = principal * Math.pow(1 + rate / 100, years) +
    monthlyContribution * 12 * ((Math.pow(1 + rate / 100, years) - 1) / (rate / 100));

  try {
    const prompt = `Explain in simple terms how saving $${principal} now plus $${monthlyContribution}/month for ${years} years at ${rate}% annual return will grow to approximately $${futureValue.toFixed(2)}. Make it exciting and motivating for a young person!`;

    const response = await callGemini(prompt, 0.8);

    return {
      futureValue: futureValue.toFixed(2),
      explanation: response,
    };
  } catch (error) {
    console.error('Error getting compounding advice:', error);
    return {
      futureValue: futureValue.toFixed(2),
      explanation: 'Start saving early to take advantage of compound interest!',
    };
  }
};


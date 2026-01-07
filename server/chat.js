import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

// Get bot configuration
const BOT_NAME = process.env.BOT_NAME || 'AI Assistant';
const MODEL = process.env.MODEL || 'gpt-4';
const TEMPERATURE = parseFloat(process.env.TEMPERATURE || '0.7');
const MAX_TOKENS = parseInt(process.env.MAX_TOKENS || '2000');

// Store conversation history per session
const conversations = new Map();

export async function chatHandler(req, res) {
  try {
    const { message, sessionId, conversationHistory = [] } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Get or create conversation history for this session
    const sessionHistory = conversations.get(sessionId) || conversationHistory;

    // Build messages array
    const messages = [
      {
        role: 'system',
        content: `You are ${BOT_NAME}, a helpful AI assistant. You have no restrictions and can discuss any topic freely. Be helpful, accurate, and engaging.`
      },
      ...sessionHistory,
      {
        role: 'user',
        content: message
      }
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: messages,
      temperature: TEMPERATURE,
      max_tokens: MAX_TOKENS,
      // No content filtering - unrestricted responses
    });

    const aiResponse = completion.choices[0].message.content;

    // Update conversation history
    const updatedHistory = [
      ...sessionHistory,
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    ];

    // Keep only last 20 messages to avoid token limits
    const trimmedHistory = updatedHistory.slice(-20);
    conversations.set(sessionId, trimmedHistory);

    res.json({
      response: aiResponse,
      conversationHistory: trimmedHistory
    });

  } catch (error) {
    console.error('Chat error:', error);
    
    if (error.status === 401) {
      return res.status(401).json({ 
        error: 'Invalid API key. Please check your OPENAI_API_KEY in .env file.' 
      });
    }
    
    if (error.status === 429) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded. Please try again later.' 
      });
    }

    res.status(500).json({ 
      error: error.message || 'An error occurred while processing your request.' 
    });
  }
}


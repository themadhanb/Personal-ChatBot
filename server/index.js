import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { chatHandler } from './chat.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Chat endpoint
app.post('/api/chat', chatHandler);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Chatbot API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Personal AI Chatbot server running on http://localhost:${PORT}`);
  console.log(`📝 Configure your bot name and API key in .env file`);
});


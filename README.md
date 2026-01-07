# Personal AI Chatbot

A fully customizable, unrestricted AI chatbot similar to ChatGPT and DeepSeek. Name it whatever you want, use it for personal purposes with no content restrictions.

## Features

- 🎨 **Beautiful ChatGPT-like Interface** - Modern, responsive design
- 🤖 **Fully Customizable** - Name your bot, configure model, temperature, etc.
- 🚫 **No Restrictions** - Unrestricted responses, no content filtering
- 💬 **Conversation Memory** - Maintains context throughout the conversation
- ⚡ **Fast & Responsive** - Real-time typing indicators and smooth animations
- 🔒 **Privacy First** - All data stays local, API keys stored securely
- 📱 **Mobile Friendly** - Works perfectly on all devices

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd personal-ai-chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your settings:**
   ```bash
   # Copy the example env file
   cp .env.example .env
   
   # Edit .env and add your OpenAI API key
   # You can also customize bot name, model, etc.
   ```

4. **Start the server:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## Configuration

Edit the `.env` file to customize:

- **OPENAI_API_KEY**: Your OpenAI API key (required)
- **BOT_NAME**: Name your chatbot (default: "AI Assistant")
- **MODEL**: Choose the AI model (gpt-4, gpt-4-turbo, gpt-3.5-turbo, gpt-4o)
- **TEMPERATURE**: Control creativity (0.0-2.0, default: 0.7)
- **MAX_TOKENS**: Maximum response length (default: 2000)
- **PORT**: Server port (default: 3000)

## Usage

1. **Start the server** with `npm start`
2. **Open** `http://localhost:3000` in your browser
3. **Start chatting** - Type your message and press Enter
4. **Customize** - Click the settings icon (⚙️) to change bot name and other settings
5. **Clear chat** - Click the trash icon (🗑️) to start a new conversation

## Advanced Features

### Custom Bot Name
- Change it in settings (⚙️ button) or in the `.env` file
- The name appears in the header and system prompt

### Model Selection
- **GPT-4**: Most capable, best quality (slower, more expensive)
- **GPT-4 Turbo**: Fast GPT-4 variant
- **GPT-3.5 Turbo**: Fast and affordable
- **GPT-4o**: Latest optimized model

### Temperature Control
- **0.0-0.3**: Very focused, deterministic responses
- **0.7**: Balanced (recommended)
- **1.0-2.0**: More creative and varied responses

## Project Structure

```
personal-ai-chatbot/
├── server/
│   ├── index.js          # Express server
│   └── chat.js           # AI chat handler
├── public/
│   ├── index.html        # Main HTML
│   ├── styles.css        # Styling
│   └── app.js            # Frontend JavaScript
├── .env.example          # Configuration template
├── .gitignore           # Git ignore file
├── package.json         # Dependencies
└── README.md            # This file
```

## API Endpoints

- `POST /api/chat` - Send a message and get AI response
- `GET /api/health` - Health check endpoint

## Troubleshooting

### "Invalid API key" error
- Make sure your `.env` file has a valid `OPENAI_API_KEY`
- Restart the server after changing `.env`

### "Rate limit exceeded" error
- You've hit OpenAI's rate limit
- Wait a moment and try again
- Consider upgrading your OpenAI plan

### Server won't start
- Make sure Node.js is installed: `node --version`
- Install dependencies: `npm install`
- Check if port 3000 is already in use

### No response from AI
- Check your internet connection
- Verify your API key is valid
- Check server console for errors
- Ensure you have credits in your OpenAI account

## Privacy & Security

- All conversations are stored locally in your browser
- API keys are stored in `.env` file (never commit this to git)
- No data is sent to any server except OpenAI's API
- Conversation history is session-based and cleared when you clear chat

## Customization

### Change Colors
Edit `public/styles.css` and modify the CSS variables in `:root`:

```css
:root {
    --bg-primary: #343541;
    --accent: #10a37f;
    /* ... */
}
```

### Add Features
- Edit `public/app.js` for frontend features
- Edit `server/chat.js` for backend/AI logic
- Modify `public/index.html` for UI changes

## Using Other AI APIs

To use other AI providers (like DeepSeek, Anthropic, etc.):

1. Modify `server/chat.js` to use their API
2. Update the API key configuration in `.env`
3. Adjust the request/response format as needed

## License

MIT License - Use freely for personal projects.

## Disclaimer

This is a personal AI chatbot tool. Use responsibly and in accordance with OpenAI's terms of service. The "no restrictions" feature means the AI won't self-censor, but you should still use it responsibly.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review server console logs
3. Verify your API key and configuration

Enjoy your personal AI chatbot! 🚀


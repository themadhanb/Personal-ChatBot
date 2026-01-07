// Configuration
const API_URL = window.location.origin;
let sessionId = generateSessionId();
let conversationHistory = [];
let botName = 'AI Assistant';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    setupEventListeners();
    updateBotName();
});

// Generate unique session ID
function generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Event Listeners
function setupEventListeners() {
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const clearBtn = document.getElementById('clear-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const closeSettings = document.getElementById('close-settings');
    const saveSettings = document.getElementById('save-settings');
    const tempInput = document.getElementById('temperature-input');
    const tempValue = document.getElementById('temp-value');

    // Send message
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Auto-resize textarea
    messageInput.addEventListener('input', () => {
        messageInput.style.height = 'auto';
        messageInput.style.height = Math.min(messageInput.scrollHeight, 200) + 'px';
        sendBtn.disabled = !messageInput.value.trim();
    });

    // Clear chat
    clearBtn.addEventListener('click', clearChat);

    // Settings modal
    settingsBtn.addEventListener('click', openSettings);
    closeSettings.addEventListener('click', closeSettingsModal);
    saveSettings.addEventListener('click', saveSettingsHandler);

    // Temperature slider
    tempInput.addEventListener('input', (e) => {
        tempValue.textContent = e.target.value;
    });

    // Close modal on outside click
    document.getElementById('settings-modal').addEventListener('click', (e) => {
        if (e.target.id === 'settings-modal') {
            closeSettingsModal();
        }
    });
}

// Send message
async function sendMessage() {
    const messageInput = document.getElementById('message-input');
    const message = messageInput.value.trim();

    if (!message) return;

    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    document.getElementById('send-btn').disabled = true;

    // Remove welcome message
    const welcomeMsg = document.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }

    // Add user message to UI
    addMessage('user', message);

    // Show typing indicator
    const typingId = addTypingIndicator();

    try {
        const response = await fetch(`${API_URL}/api/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                sessionId: sessionId,
                conversationHistory: conversationHistory
            })
        });

        const data = await response.json();

        // Remove typing indicator
        removeTypingIndicator(typingId);

        if (!response.ok) {
            throw new Error(data.error || 'Failed to get response');
        }

        // Add AI response to UI
        addMessage('ai', data.response);
        conversationHistory = data.conversationHistory || [];

    } catch (error) {
        removeTypingIndicator(typingId);
        addErrorMessage(error.message);
        console.error('Error:', error);
    }
}

// Add message to chat
function addMessage(role, content) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? 'U' : 'AI';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Format message content (support markdown-like formatting)
    contentDiv.innerHTML = formatMessage(content);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);

    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Format message content
function formatMessage(text) {
    // Escape HTML first
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');

    // Code blocks
    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
    
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Bold
    html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // Italic
    html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
    
    // Line breaks
    html = html.replace(/\n/g, '<br>');

    return html;
}

// Add typing indicator
function addTypingIndicator() {
    const messagesContainer = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai';
    typingDiv.id = 'typing-indicator';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';

    typingDiv.appendChild(avatar);
    typingDiv.appendChild(contentDiv);
    messagesContainer.appendChild(typingDiv);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return 'typing-indicator';
}

// Remove typing indicator
function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}

// Add error message
function addErrorMessage(message) {
    const messagesContainer = document.getElementById('chat-messages');
    const errorDiv = document.createElement('div');
    errorDiv.className = 'message ai';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<div class="error-message">❌ Error: ${message}</div>`;

    errorDiv.appendChild(avatar);
    errorDiv.appendChild(contentDiv);
    messagesContainer.appendChild(errorDiv);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Clear chat
function clearChat() {
    if (confirm('Are you sure you want to clear the chat?')) {
        const messagesContainer = document.getElementById('chat-messages');
        messagesContainer.innerHTML = `
            <div class="welcome-message">
                <div class="welcome-icon">🤖</div>
                <h2>Welcome to your Personal AI Chatbot!</h2>
                <p>Start a conversation by typing a message below. No restrictions, fully customizable.</p>
            </div>
        `;
        conversationHistory = [];
        sessionId = generateSessionId();
    }
}

// Settings
function openSettings() {
    const modal = document.getElementById('settings-modal');
    const nameInput = document.getElementById('bot-name-input');
    const apiKeyInput = document.getElementById('api-key-input');
    const modelSelect = document.getElementById('model-select');
    const tempInput = document.getElementById('temperature-input');

    // Load current settings
    const settings = getSettings();
    nameInput.value = settings.botName || botName;
    apiKeyInput.value = settings.apiKey || '';
    modelSelect.value = settings.model || 'gpt-4';
    tempInput.value = settings.temperature || 0.7;
    document.getElementById('temp-value').textContent = tempInput.value;

    modal.classList.add('active');
}

function closeSettingsModal() {
    document.getElementById('settings-modal').classList.remove('active');
}

function saveSettingsHandler() {
    const nameInput = document.getElementById('bot-name-input');
    const apiKeyInput = document.getElementById('api-key-input');
    const modelSelect = document.getElementById('model-select');
    const tempInput = document.getElementById('temperature-input');

    const settings = {
        botName: nameInput.value.trim() || 'AI Assistant',
        apiKey: apiKeyInput.value.trim(),
        model: modelSelect.value,
        temperature: parseFloat(tempInput.value)
    };

    saveSettings(settings);
    botName = settings.botName;
    updateBotName();
    closeSettingsModal();
    
    alert('Settings saved! Note: API key changes require server restart with .env file update.');
}

// Settings storage (localStorage)
function saveSettings(settings) {
    localStorage.setItem('chatbotSettings', JSON.stringify(settings));
}

function getSettings() {
    const saved = localStorage.getItem('chatbotSettings');
    return saved ? JSON.parse(saved) : {};
}

function loadSettings() {
    const settings = getSettings();
    if (settings.botName) {
        botName = settings.botName;
        updateBotName();
    }
}

function updateBotName() {
    document.getElementById('bot-name').textContent = botName;
}


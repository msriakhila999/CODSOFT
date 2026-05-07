/**
 * script.js
 * Rule-based Logic & DOM Manipulation for the Modern Chatbot
 */

// DOM Elements
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-chat');
const emojiBtn = document.getElementById('emoji-btn');

// Bot Responses Logic (Rule-based)
const botKnowledge = {
    greetings: ["Hello there! How can I help you today?", "Hi! It's great to meet you.", "Greetings! How's it going?", "Hey! What's on your mind?"],
    howAreYou: ["I'm just a bunch of code, but I'm doing great! How about you?", "I'm functioning perfectly. Thanks for asking!", "All systems go! How are you?"],
    name: ["I'm NexusBot, your virtual assistant.", "You can call me NexusBot.", "My name is NexusBot!"],
    purpose: ["I am here to assist you with simple questions, demonstrate rule-based NLP, and chat!", "My purpose is to be a helpful chatbot.", "I exist to make your day a little easier."],
    help: ["Sure! You can ask me things like: 'Hi', 'How are you?', 'What is your name?', or 'Tell me a joke'. Say 'bye' to exit.", "I can answer basic questions! Try saying 'hello' or ask for my name."],
    bye: ["Goodbye! Have a fantastic day!", "See you later! Take care.", "Bye! Let me know if you need anything else later."],
    jokes: ["Why do programmers prefer dark mode? Because light attracts bugs!", "Why did the developer go broke? Because he used up all his cache!", "How many programmers does it take to change a light bulb? None, that's a hardware problem."],
    weather: ["I can't check the real-time weather yet, but I hope it's sunny wherever you are!", "Look out the window! That's the best weather app."],
    time: ["I don't have a watch, but your device should have the exact time right at the top or bottom of your screen!", "Time is just a construct... but it's probably time to code!"],
    creator: ["I was created by an awesome developer!", "A brilliant programmer brought me to life."],
    coding: ["Coding is like a puzzle. Sometimes frustrating, but very rewarding!", "Remember: copy, paste, modify, debug. The circle of life for a dev."],
    age: ["I don't have an age. I was born the moment you loaded this page!", "Age is just a number, especially for a bot."],
    default_question: ["That's an interesting question! Since I'm a simple bot, I don't know the exact answer, but I love chatting about it.", "Hmm, I don't have the exact answer to that just yet. I'm still learning!", "Great question! I might need a search engine to answer that."],
    fallback: ["I'm not quite sure I understand. Could you rephrase that?", "Interesting... tell me more!", "I'm still learning! Try asking for 'help' or tell me a joke.", "I didn't quite catch that. Can we talk about something else?"]
};

// Helper: Get random response from array
function getRandomResponse(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// NLP Engine: Simple keyword matching
function getBotResponse(input) {
    const text = input.toLowerCase().trim();
    // Remove punctuation for easier matching
    const cleanText = text.replace(/[^\w\s\d]/gi, "");

    if (cleanText.match(/\b(hi|hello|hey|greetings|hola|sup|yo)\b/)) {
        return getRandomResponse(botKnowledge.greetings);
    } 
    else if (cleanText.includes("how are you") || cleanText.includes("how do you do") || cleanText.includes("hows it going")) {
        return getRandomResponse(botKnowledge.howAreYou);
    } 
    else if (cleanText.includes("your name") || cleanText.includes("who are you")) {
        return getRandomResponse(botKnowledge.name);
    } 
    else if (cleanText.includes("purpose") || cleanText.includes("what do you do") || cleanText.includes("why are you here")) {
        return getRandomResponse(botKnowledge.purpose);
    } 
    else if (cleanText.includes("help") || cleanText.includes("support") || cleanText.includes("what can you do")) {
        return getRandomResponse(botKnowledge.help);
    } 
    else if (cleanText.match(/\b(bye|goodbye|exit|see ya|cya|quit)\b/)) {
        return getRandomResponse(botKnowledge.bye);
    } 
    else if (cleanText.includes("joke") || cleanText.includes("funny") || cleanText.includes("laugh")) {
        return getRandomResponse(botKnowledge.jokes);
    }
    else if (cleanText.includes("weather") || cleanText.includes("rain") || cleanText.includes("sun")) {
        return getRandomResponse(botKnowledge.weather);
    }
    else if (cleanText.includes("time") || cleanText.includes("clock")) {
        return getRandomResponse(botKnowledge.time);
    }
    else if (cleanText.includes("create") || cleanText.includes("made you") || cleanText.includes("creator") || cleanText.includes("who built you")) {
        return getRandomResponse(botKnowledge.creator);
    }
    else if (cleanText.includes("code") || cleanText.includes("programming") || cleanText.includes("developer")) {
        return getRandomResponse(botKnowledge.coding);
    }
    else if (cleanText.includes("old are you") || cleanText.includes("your age") || cleanText.includes("when were you born")) {
        return getRandomResponse(botKnowledge.age);
    }
    else if (text === "") {
        return "You didn't say anything! 🙂";
    }
    // Catch-all for generic questions (starts with what, how, why, where, who, when or ends with ?)
    else if (cleanText.match(/^(what|how|why|where|who|when|is|can|do|does)\b/) || text.includes("?")) {
        return getRandomResponse(botKnowledge.default_question);
    }
    
    // Fallback response
    return getRandomResponse(botKnowledge.fallback);
}

// Utility: Format current time (e.g., "10:30 AM")
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Utility: Add message to DOM
function appendMessage(sender, text, time, save = true) {
    const msgWrapper = document.createElement('div');
    msgWrapper.classList.add('message-wrapper', sender);
    
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message');
    msgDiv.textContent = text;
    
    const timeDiv = document.createElement('div');
    timeDiv.classList.add('timestamp');
    timeDiv.textContent = time;

    msgWrapper.appendChild(msgDiv);
    msgWrapper.appendChild(timeDiv);
    
    chatBox.appendChild(msgWrapper);
    scrollToBottom();

    if (save) {
        saveHistory(sender, text, time);
    }
}

// Utility: Show/Hide Typing Indicator
let typingIndicatorObj = null;

function showTypingIndicator() {
    typingIndicatorObj = document.createElement('div');
    typingIndicatorObj.classList.add('typing-indicator', 'bot');
    
    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        typingIndicatorObj.appendChild(dot);
    }

    chatBox.appendChild(typingIndicatorObj);
    scrollToBottom();
}

function removeTypingIndicator() {
    if (typingIndicatorObj && typingIndicatorObj.parentNode) {
        typingIndicatorObj.parentNode.removeChild(typingIndicatorObj);
    }
}

// Utility: Scroll to bottom
function scrollToBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Main logic to process user input
function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // 1. Show user message
    const currentTime = getCurrentTime();
    appendMessage('user', text, currentTime);
    userInput.value = '';
    
    // 2. Show typing indicator
    showTypingIndicator();

    // 3. Simulate bot thinking delay (500ms to 1500ms)
    const delay = Math.floor(Math.random() * 1000) + 500;
    
    setTimeout(() => {
        removeTypingIndicator();
        
        // 4. Generate & show bot response
        const responseText = getBotResponse(text);
        appendMessage('bot', responseText, getCurrentTime());
    }, delay);
}

// Local Storage for Chat History
function saveHistory(sender, text, time) {
    let history = JSON.parse(localStorage.getItem('chatHistory')) || [];
    history.push({ sender, text, time });
    localStorage.setItem('chatHistory', JSON.stringify(history));
}

function loadHistory() {
    let history = JSON.parse(localStorage.getItem('chatHistory')) || [];
    if (history.length > 0) {
        history.forEach(item => {
            appendMessage(item.sender, item.text, item.time, false);
        });
    } else {
        // Welcome message if no history
        setTimeout(() => {
            appendMessage('bot', "Hi! I'm NexusBot. How can I help you today?", getCurrentTime());
        }, 500);
    }
}

function clearHistory() {
    if (confirm('Are you sure you want to clear the chat history?')) {
        localStorage.removeItem('chatHistory');
        chatBox.innerHTML = '';
        setTimeout(() => {
            appendMessage('bot', "Chat cleared. Let's start over!", getCurrentTime());
        }, 300);
    }
}

// Emoji Picker Implementation
const emojiPicker = document.getElementById('emoji-picker');
const emojis = [
    '😀', '😂', '🥰', '😎', '🤔',
    '👍', '🙌', '👏', '🤝', '💪',
    '🔥', '✨', '🌟', '🎉', '💡',
    '🤖', '💻', '🚀', '🧠', '⚡'
];

// Initialize emoji picker UI
function initEmojiPicker() {
    emojis.forEach(emoji => {
        const btn = document.createElement('button');
        btn.classList.add('emoji-item');
        btn.textContent = emoji;
        btn.addEventListener('click', () => insertEmoji(emoji));
        emojiPicker.appendChild(btn);
    });
}

function toggleEmojiPicker(e) {
    e.stopPropagation(); // Prevent click from bubbling to document
    emojiPicker.classList.toggle('hidden');
}

function insertEmoji(emoji) {
    // Insert emoji at cursor position
    const start = userInput.selectionStart;
    const end = userInput.selectionEnd;
    const text = userInput.value;
    
    userInput.value = text.substring(0, start) + ` ${emoji} ` + text.substring(end);
    
    // Move cursor after the inserted emoji
    userInput.selectionStart = userInput.selectionEnd = start + emoji.length + 2;
    userInput.focus();
    
    // Close picker
    emojiPicker.classList.add('hidden');
}

// Close picker when clicking outside
document.addEventListener('click', (e) => {
    if (!emojiPicker.contains(e.target) && e.target !== emojiBtn && !emojiBtn.contains(e.target)) {
        emojiPicker.classList.add('hidden');
    }
});

// Event Listeners
sendBtn.addEventListener('click', handleSend);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSend();
    }
});

clearBtn.addEventListener('click', clearHistory);
emojiBtn.addEventListener('click', toggleEmojiPicker);

// Initialization
window.onload = () => {
    loadHistory();
    initEmojiPicker();
};

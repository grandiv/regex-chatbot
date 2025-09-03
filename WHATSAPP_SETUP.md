# 📱 WhatsApp Integration Guide for Mental Health Support Bot

This guide provides step-by-step instructions to integrate your regex-based mental health chatbot with WhatsApp using the `whatsapp-web.js` library.

## 🚀 Quick Start

```bash
# Install WhatsApp dependencies (already included in package.json)
npm install whatsapp-web.js qrcode-terminal

# Start the WhatsApp bot
npm run whatsapp
# OR
node src/whatsapp-bot.js
```

## 📋 Prerequisites

1. **Node.js**: Version 16 or higher
2. **Chrome/Chromium**: Required for WhatsApp Web automation
3. **WhatsApp Account**: Active WhatsApp account on your mobile device
4. **Stable Internet**: Reliable internet connection

## 🔧 Installation Steps

### Step 1: Install Dependencies

The required dependencies are already included in your project:

```bash
npm install
```

**Dependencies added:**

- `whatsapp-web.js`: WhatsApp Web API automation
- `qrcode-terminal`: Display QR codes in terminal

### Step 2: Project Structure

Your project now includes:

```
regex-chatbot/
├── src/
│   ├── whatsapp-bot.js     ← NEW: WhatsApp integration
│   ├── chatbot/            ← Existing: Core chatbot logic
│   ├── discord-bot.js      ← Existing: Discord integration
│   └── cli.js              ← Existing: CLI interface
├── package.json            ← Updated: WhatsApp script added
└── README.md
```

### Step 3: Environment Configuration

No additional environment variables required for WhatsApp! The bot uses local authentication via QR code scanning.

## 🚀 Running the WhatsApp Bot

### Method 1: Using npm script

```bash
npm run whatsapp
```

### Method 2: Direct node execution

```bash
node src/whatsapp-bot.js
```

### Method 3: Through main index

```bash
node src/index.js whatsapp
```

## 📱 Authentication Process

When you start the WhatsApp bot, you'll see:

1. **QR Code Display**: A QR code will appear in your terminal
2. **Scan with WhatsApp**:
   - Open WhatsApp on your mobile device
   - Go to **Settings** > **Connected Devices** > **Connect Device**
   - Scan the QR code displayed in your terminal
3. **Authentication**: Once scanned, the bot will authenticate and connect
4. **Ready**: You'll see "WhatsApp Mental Health Bot is ready!" message

## 💬 How It Works

### Message Handling

- **Direct Messages**: Bot responds to all direct messages
- **Group Messages**: Bot responds when mentioned with keywords like:
  - `@bot`
  - `@mentalhealth`
  - `@support`
  - `mental health bot`

### Features

- ✅ **Emotion Detection**: Recognizes sadness, anxiety, anger, stress, etc.
- ✅ **Crisis Intervention**: Detects crisis situations and provides resources
- ✅ **Pronoun Reflection**: Implements therapeutic active listening
- ✅ **Natural Typing**: Shows "typing..." indicator for natural conversation
- ✅ **Message Splitting**: Handles long responses by splitting them
- ✅ **Emoji Support**: Adds emotional context with emojis
- ✅ **Crisis Resources**: Automatic crisis helpline information

### Example Conversation

**User**: "I feel really sad today"
**Bot**: 💙 I hear that you're feeling really sad today. It sounds like you're going through a difficult time. What you're experiencing is valid, and it's okay to feel this way. Sometimes sadness can feel overwhelming, but please know that you don't have to face this alone.

**User**: "I don't know what to do anymore"
**Bot**: 🫂 It sounds like you feel lost and uncertain about your path forward. That feeling of not knowing what to do can be incredibly overwhelming. You're reaching out, which shows strength even in this difficult moment.

## 🛡️ Safety Features

### Crisis Detection

The bot automatically detects crisis indicators and responds with:

- Immediate crisis resources
- Suicide prevention hotline numbers
- Crisis text line information
- Emergency services guidance

### Crisis Resources Provided

- **🇺🇸 988** - Suicide & Crisis Lifeline
- **📱 Text HOME to 741741** - Crisis Text Line
- **🌍 findahelpline.com** - International Resources
- **🚑 911** - Emergency Services

## ⚙️ Configuration Options

You can customize the WhatsApp bot behavior by modifying `src/whatsapp-bot.js`:

```javascript
this.config = {
  responseDelay: 2000, // Delay before responding (ms)
  maxMessageLength: 4096, // WhatsApp message limit
  enableTypingIndicator: true, // Show typing indicator
  welcomeNewMembers: false, // Welcome new group members
};
```

## 📊 Monitoring and Logging

### Bot Statistics

Access real-time statistics:

```javascript
const stats = bot.getStats();
console.log(stats);
```

### Logging

All interactions are logged with Winston:

- User messages and responses
- Crisis interventions
- Error handling
- Authentication events

### Log Files Location

```
logs/
├── combined.log    ← All log entries
├── error.log       ← Error entries only
└── mental-health-YYYY-MM-DD.log ← Daily logs
```

## 🚨 Troubleshooting

### Common Issues

#### 1. QR Code Not Appearing

**Problem**: Terminal doesn't show QR code
**Solution**:

```bash
# Ensure terminal supports Unicode characters
# Try running in different terminal (Command Prompt, PowerShell, Git Bash)
```

#### 2. Authentication Failed

**Problem**: "WhatsApp authentication failed"
**Solutions**:

- Check internet connection
- Ensure you're scanning with correct WhatsApp account
- Clear authentication data: Delete `.wwebjs_auth` folder
- Restart the bot

#### 3. Chrome/Chromium Issues

**Problem**: "Chrome not found" or browser errors
**Solutions**:

```bash
# Install Chrome or Chromium
# Windows: Download from Google Chrome website
# Add Chrome to PATH environment variable
```

#### 4. Connection Timeouts

**Problem**: Bot disconnects frequently
**Solutions**:

- Check internet stability
- Ensure WhatsApp Web is working in browser
- Keep your phone connected to internet
- Don't logout from WhatsApp Web manually

### Debug Mode

Enable debug logging by setting log level:

```javascript
// In whatsapp-bot.js constructor
this.chatbot = new ChatBot({
  name: "WhatsApp Mental Health Bot",
  logLevel: "debug", // Changed from 'info' to 'debug'
  silent: false,
});
```

## 🔒 Security Considerations

### Data Privacy

- Authentication data stored locally in `.wwebjs_auth/`
- No message content stored permanently (only in logs if enabled)
- Session data encrypted by WhatsApp Web protocol

### Best Practices

1. **Run on trusted systems** - Don't run on shared computers
2. **Monitor logs** - Regular check for unusual activity
3. **Limit group access** - Be selective about which groups the bot joins
4. **Regular updates** - Keep dependencies updated

### Folder Structure After Setup

```
regex-chatbot/
├── .wwebjs_auth/           ← NEW: WhatsApp authentication data
│   └── session-mental-health-bot/
├── src/whatsapp-bot.js     ← NEW: WhatsApp integration
└── logs/                   ← Enhanced: WhatsApp interaction logs
```

## 🔄 Integration with Existing Features

### Core Chatbot Compatibility

The WhatsApp integration uses the same core `ChatBot` class, so all existing features work:

- ✅ All 71 regex patterns
- ✅ Pronoun reflection
- ✅ Emotion detection
- ✅ Crisis intervention
- ✅ Conversation history
- ✅ Statistics tracking

### Multi-Platform Support

You can run multiple platforms simultaneously:

```bash
# Terminal 1: WhatsApp Bot
npm run whatsapp

# Terminal 2: Discord Bot
npm run discord

# Terminal 3: CLI for testing
npm run cli
```

## 📈 Usage Analytics

### Built-in Statistics

Track bot performance:

```javascript
{
  chatbot: {
    totalInteractions: 150,
    crisisInterventions: 3,
    emotionDetections: {
      sadness: 45,
      anxiety: 32,
      stress: 28,
      hope: 12
    }
  },
  whatsapp: {
    isReady: true,
    activeChats: 8
  }
}
```

## 🆘 Crisis Intervention Features

### Automatic Detection

The bot automatically detects crisis keywords and phrases:

- Suicide ideation
- Self-harm indicators
- Severe depression markers
- Emergency situations

### Response Protocol

1. **Immediate Support**: Compassionate response
2. **Crisis Resources**: Phone numbers and websites
3. **Professional Guidance**: Recommendation for immediate help
4. **Logging**: Crisis intervention logged for monitoring

## 🔧 Advanced Configuration

### Custom Message Responses

Modify emotional responses in `src/chatbot/patterns.js`:

```javascript
// Add new patterns or modify existing ones
const customPatterns = [
  {
    pattern: /your custom regex here/i,
    responses: ["Your custom response"],
    emotion: "custom_emotion",
  },
];
```

### WhatsApp-Specific Features

```javascript
// In whatsapp-bot.js, customize:
- Response delays
- Message formatting
- Group behavior
- Media handling
- Crisis escalation
```

## 📞 Support

If you encounter issues:

1. **Check logs**: Look in `logs/` folder for error details
2. **GitHub Issues**: Report bugs in your repository
3. **WhatsApp Web Status**: Check if WhatsApp Web is working in browser
4. **Dependencies**: Ensure all npm packages are installed correctly

## 🎯 Next Steps

1. **Test the integration** with various message types
2. **Configure crisis resources** for your region/language
3. **Customize responses** for your specific use case
4. **Set up monitoring** for production deployment
5. **Consider hosting** on cloud platforms for 24/7 availability

## 🏆 Congratulations!

You now have a fully functional **multi-platform mental health support chatbot** that works on:

- ✅ **CLI** (Command Line Interface)
- ✅ **Discord** (Discord servers and DMs)
- ✅ **WhatsApp** (Direct messages and groups)

Your bot provides professional-grade mental health support with crisis intervention capabilities across all major communication platforms! 🌟

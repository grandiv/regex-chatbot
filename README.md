# Regex Mental Health Support Chatbot

A rule-based chatbot designed to provide emotional support and mental health guidance using regex pattern matching and pronoun reflection techniques. The bot can operate in CLI mode or be integrated with Discord.

## 🎯 Purpose & Problem Statement

This chatbot addresses the growing need for accessible mental health support by:

- Providing 24/7 emotional support through conversation
- Using established therapeutic techniques like reflection and active listening
- Offering immediate responses to users experiencing stress, anxiety, or emotional difficulties
- Creating a safe, non-judgmental space for users to express their feelings

## 🚀 Features

- **Rule-based Pattern Matching**: Uses regex patterns to understand user emotions and concerns
- **Pronoun Reflection**: Implements therapeutic reflection techniques by converting pronouns (I → you, my → your)
- **Emotional Recognition**: Detects emotions like sadness, anger, anxiety, happiness, and stress
- **Contextual Responses**: Provides appropriate responses based on detected emotional state
- **Multi-platform Support**: Works in CLI, Discord, and WhatsApp
- **Comprehensive Logging**: Tracks conversations and bot performance
- **Extensive Testing**: Unit and functional tests ensure reliability

## 📋 Prerequisites

- Node.js (v16.0.0 or higher)
- npm or yarn
- Discord Bot Token (for Discord integration)

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd regex-chatbot
npm install
```

### 2. Environment Configuration

Copy the example environment file:

```bash
copy .env.example .env
```

Edit `.env` file and add your Discord bot token:

```
DISCORD_TOKEN=your_discord_bot_token_here
DISCORD_CLIENT_ID=your_discord_application_id
LOG_LEVEL=info
```

### 3. Discord Bot Setup (Optional)

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to "Bot" section and create a bot
4. Copy the token and add it to your `.env` file
5. Go to OAuth2 > URL Generator
6. Select "bot" scope and "Send Messages" permission
7. Use the generated URL to invite the bot to your server

## 🏃‍♂️ Running the Application

### CLI Mode

```bash
npm run cli
```

### Discord Bot

```bash
npm run discord
```

### WhatsApp Bot

```bash
npm run whatsapp
# Then scan QR code with your WhatsApp mobile app
```

### Development Mode (with auto-restart)

```bash
npm run dev
```

### Run Tests

```bash
npm test
```

## 🧪 Testing

The project includes comprehensive tests covering:

- Pattern matching accuracy
- Pronoun reflection functionality
- Emotional state detection
- Response generation
- Integration scenarios

Run tests with:

```bash
npm test
```

For watch mode:

```bash
npm run test:watch
```

## 📁 Project Structure

```
regex-chatbot/
├── src/
│   ├── chatbot/
│   │   ├── ChatBot.js          # Main chatbot logic
│   │   ├── patterns.js         # Regex patterns and responses
│   │   └── utils.js            # Utility functions
│   ├── cli.js                  # CLI interface
│   ├── discord-bot.js          # Discord integration
│   └── index.js                # Main entry point
├── tests/
│   ├── chatbot.test.js         # Chatbot unit tests
│   ├── patterns.test.js        # Pattern matching tests
│   ├── integration.test.js     # Integration tests
│   └── utils.test.js           # Utility function tests
├── logs/                       # Application logs
├── demo/                       # Demo screenshots and GIFs
├── .env.example               # Environment template
├── package.json
└── README.md
```

## 💬 Usage Examples

### CLI Interaction

```
User: I feel really sad today
Bot: I hear that you feel really sad today. It sounds like you're going through a difficult time. Can you tell me more about what's making you feel this way?

User: My job is stressing me out
Bot: It sounds like your job is causing you stress. Work-related stress can be really challenging. What aspects of your job are particularly stressful for you?
```

### Discord Integration

Simply mention the bot or send a direct message on Discord, and it will respond with supportive messages based on the emotional content of your message.

## 📊 Bot Capabilities

The bot can recognize and respond to:

- **Emotional States**: Sadness, anger, anxiety, happiness, stress, loneliness
- **Life Situations**: Work stress, relationship issues, family problems, health concerns
- **Therapeutic Needs**: Need for validation, coping strategies, encouragement

## 🔧 Configuration

### Environment Variables

- `DISCORD_TOKEN`: Your Discord bot token
- `DISCORD_CLIENT_ID`: Your Discord application ID
- `LOG_LEVEL`: Logging level (error, warn, info, debug)

### Customization

- Add new patterns in `src/chatbot/patterns.js`
- Modify responses to fit your use case
- Extend emotional recognition capabilities

## 📋 Demo

See the `demo/` folder for:

- Conversation screenshots
- Discord integration demo
- CLI usage examples

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This chatbot is designed for emotional support and should not replace professional mental health care. If you're experiencing severe mental health issues, please consult with a qualified mental health professional.

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.

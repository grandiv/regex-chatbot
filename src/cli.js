/**
 * Command Line Interface for the Mental Health Support Chatbot
 * Provides an interactive terminal-based conversation experience
 */

const readline = require("readline");
const ChatBot = require("./chatbot/ChatBot");
require("dotenv").config();

class CLIInterface {
  constructor() {
    this.bot = new ChatBot({
      name: "MentalHealthBot CLI",
      logLevel: "info",
    });

    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "\nYou: ",
    });

    this.isRunning = false;
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    // Handle user input
    this.rl.on("line", async (input) => {
      if (!this.isRunning) return;

      const trimmedInput = input.trim();

      // Handle special commands
      if (this.handleSpecialCommands(trimmedInput)) {
        return;
      }

      if (trimmedInput) {
        await this.processUserInput(trimmedInput);
      }

      this.rl.prompt();
    });

    // Handle Ctrl+C gracefully
    this.rl.on("SIGINT", () => {
      this.shutdown();
    });

    // Handle readline close
    this.rl.on("close", () => {
      this.shutdown();
    });
  }

  async processUserInput(input) {
    try {
      // Show typing indicator
      process.stdout.write("Bot is thinking...");

      // Process input through chatbot
      const response = await this.bot.processInput(input, {
        platform: "cli",
        userId: "cli-user",
      });

      // Clear typing indicator
      process.stdout.write("\r" + " ".repeat(20) + "\r");

      // Display bot response with formatting
      this.displayBotResponse(response);

      // Handle special response types
      this.handleSpecialResponseTypes(response);
    } catch (error) {
      console.error("\n❌ Error processing your message:", error.message);
    }
  }

  displayBotResponse(response) {
    const timestamp = new Date().toLocaleTimeString();
    const emotionIcon = this.getEmotionIcon(response.metadata.emotion);

    console.log(`\n🤖 Bot [${timestamp}] ${emotionIcon}: ${response.message}`);

    // Show additional context for debugging (optional)
    if (process.env.DEBUG === "true") {
      console.log(
        `   └─ Type: ${response.metadata.type}, Confidence: ${response.metadata.confidence}`
      );
    }
  }

  getEmotionIcon(emotion) {
    const emotionIcons = {
      sadness: "😢",
      anxiety: "😰",
      anger: "😠",
      happiness: "😊",
      stress: "😵",
      loneliness: "😔",
      hope: "🌟",
      crisis: "🚨",
      work_stress: "💼",
      relationship_conflict: "💔",
      self_doubt: "🤔",
    };

    return emotionIcons[emotion] || "💙";
  }

  handleSpecialCommands(input) {
    const command = input.toLowerCase();

    switch (command) {
      case "/help":
        this.showHelp();
        return true;

      case "/stats":
        this.showStats();
        return true;

      case "/history":
        this.showHistory();
        return true;

      case "/reset":
        this.resetConversation();
        return true;

      case "/quit":
      case "/exit":
        this.shutdown();
        return true;

      default:
        return false;
    }
  }

  handleSpecialResponseTypes(response) {
    if (response.metadata.type === "crisis") {
      console.log(
        "\n🚨 IMPORTANT: If you are in immediate danger, please contact emergency services."
      );
      console.log("🇺🇸 US: 988 (Suicide & Crisis Lifeline)");
      console.log("🌍 International: https://findahelpline.com");
    }

    if (response.metadata.type === "goodbye") {
      setTimeout(() => {
        console.log(
          "\nThank you for using the Mental Health Support Bot. Take care! 💙"
        );
        this.shutdown();
      }, 2000);
    }
  }

  showHelp() {
    console.log(`
╭─────────────────────────────────────────────────────────╮
│                    🤖 Bot Commands                      │
├─────────────────────────────────────────────────────────┤
│ /help     - Show this help message                     │
│ /stats    - Show conversation statistics               │
│ /history  - Show recent conversation history           │
│ /reset    - Reset the conversation                     │
│ /quit     - Exit the chatbot                          │
├─────────────────────────────────────────────────────────┤
│ Just type naturally to chat with the bot!              │
│ The bot is designed to provide emotional support.      │
╰─────────────────────────────────────────────────────────╯`);
  }

  showStats() {
    const stats = this.bot.getStats();
    const sessionDuration = Math.round(stats.sessionDuration / 1000);

    console.log(`
╭─────────────────────────────────────────────────────────╮
│                  📊 Session Statistics                 │
├─────────────────────────────────────────────────────────┤
│ Total interactions: ${stats.totalInteractions
      .toString()
      .padStart(3)} messages                │
│ Session duration:   ${sessionDuration
      .toString()
      .padStart(3)} seconds                │
│ Crisis interventions: ${stats.crisisInterventions
      .toString()
      .padStart(2)} times                  │
│ Conversation length: ${stats.conversationLength
      .toString()
      .padStart(2)} exchanges              │
├─────────────────────────────────────────────────────────┤
│ Detected emotions:                                      │`);

    Object.entries(stats.emotionDetections).forEach(([emotion, count]) => {
      const icon = this.getEmotionIcon(emotion);
      console.log(
        `│ ${icon} ${emotion.padEnd(15)}: ${count
          .toString()
          .padStart(2)} times                  │`
      );
    });

    console.log(`╰─────────────────────────────────────────────────────────╯`);
  }

  showHistory() {
    const history = this.bot.getConversationHistory(6);

    console.log("\n📜 Recent Conversation History:");
    console.log("─".repeat(50));

    if (history.length === 0) {
      console.log("No conversation history yet.");
      return;
    }

    history.forEach((entry, index) => {
      const timestamp = entry.timestamp.toLocaleTimeString();
      const speaker = entry.type === "user" ? "👤 You" : "🤖 Bot";
      const message = entry.message || entry.cleaned || "";

      console.log(
        `${speaker} [${timestamp}]: ${message.substring(0, 80)}${
          message.length > 80 ? "..." : ""
        }`
      );
    });

    console.log("─".repeat(50));
  }

  resetConversation() {
    this.bot.reset();
    console.log("\n🔄 Conversation has been reset. Starting fresh!");
  }

  start() {
    this.isRunning = true;

    // Welcome message
    console.log(`
╭─────────────────────────────────────────────────────────╮
│        🌟 Welcome to Mental Health Support Bot! 🌟     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ I'm here to listen and provide emotional support.      │
│ You can share anything that's on your mind.            │
│                                                         │
│ • Type naturally - I understand emotions and feelings  │
│ • Use /help to see available commands                  │
│ • Use /quit when you're ready to leave                 │
│                                                         │
│ Remember: I'm not a replacement for professional       │
│ mental health care, but I'm here to listen. 💙        │
│                                                         │
╰─────────────────────────────────────────────────────────╯
`);

    console.log("How are you feeling today? I'm here to listen.");
    this.rl.prompt();
  }

  shutdown() {
    if (!this.isRunning) return;

    this.isRunning = false;

    console.log("\n👋 Thank you for chatting with me today.");
    console.log(
      "Remember: You're stronger than you think, and it's okay to ask for help."
    );
    console.log("Take care of yourself! 💙\n");

    // Show final stats
    const stats = this.bot.getStats();
    if (stats.totalInteractions > 0) {
      console.log(
        `Final session stats: ${
          stats.totalInteractions
        } interactions, ${Math.round(stats.sessionDuration / 1000)}s duration`
      );
    }

    this.bot.shutdown();
    this.rl.close();
    process.exit(0);
  }
}

// Start the CLI if this file is run directly
if (require.main === module) {
  const cli = new CLIInterface();

  // Handle uncaught exceptions gracefully
  process.on("uncaughtException", (error) => {
    console.error("\n❌ Unexpected error:", error.message);
    cli.shutdown();
  });

  process.on("unhandledRejection", (reason, promise) => {
    console.error("\n❌ Unhandled promise rejection:", reason);
    cli.shutdown();
  });

  cli.start();
}

module.exports = CLIInterface;

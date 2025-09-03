/**
 * WhatsApp Bot Integration for Mental Health Support Chatbot
 * Uses whatsapp-web.js to connect with WhatsApp Web
 */

const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const ChatBot = require("./chatbot/ChatBot");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

class WhatsAppBot {
  constructor() {
    // Initialize WhatsApp client with authentication
    this.client = new Client({
      authStrategy: new LocalAuth({
        clientId: "mental-health-bot",
      }),
      puppeteer: {
        headless: true,
        args: [
          "--no-sandbox",
          "--disable-setuid-sandbox",
          "--disable-dev-shm-usage",
          "--disable-accelerated-2d-canvas",
          "--no-first-run",
          "--no-zygote",
          "--single-process",
          "--disable-gpu",
        ],
      },
    });

    // Initialize our chatbot
    this.chatbot = new ChatBot({
      name: "WhatsApp Mental Health Bot",
      logLevel: process.env.LOG_LEVEL || "info",
      silent: false,
    });

    // Track active conversations
    this.activeConversations = new Map();

    // Bot configuration
    this.config = {
      responseDelay: 2000, // 2 seconds delay to appear more natural
      maxMessageLength: 4096, // WhatsApp limit
      crisisKeywords: ["suicide", "kill myself", "end it all", "self harm"],
      enableTypingIndicator: true,
      mediaPath: path.join(__dirname, "..", "media"),
    };

    // Ensure media directory exists
    this.ensureMediaDirectory();

    this.setupEventHandlers();
  }

  /**
   * Setup event handlers for WhatsApp client
   */
  setupEventHandlers() {
    // QR Code for authentication
    this.client.on("qr", (qr) => {
      console.log("\n🔐 WHATSAPP AUTHENTICATION REQUIRED");
      console.log("═".repeat(50));
      console.log(
        "Please scan the QR code below with your WhatsApp mobile app:"
      );
      console.log("1. Open WhatsApp on your phone");
      console.log("2. Go to Settings > Connected Devices > Connect Device");
      console.log("3. Scan the QR code below\n");

      qrcode.generate(qr, { small: true });

      console.log("\n⏳ Waiting for authentication...");
    });

    // Authentication success
    this.client.on("authenticated", () => {
      console.log("✅ WhatsApp authentication successful!");
    });

    // Bot ready
    this.client.on("ready", () => {
      console.log("\n🤖 WhatsApp Mental Health Bot is ready!");
      console.log("═".repeat(50));
      console.log(`📱 Connected to WhatsApp`);
      console.log(`🧠 Mental health support patterns: Active`);
      console.log(`🆘 Crisis intervention: Enabled`);
      console.log(`📝 Logging: ${this.chatbot.logger.level.toUpperCase()}`);
      console.log("\n💬 Ready to receive messages...\n");
    });

    // Message handling
    this.client.on("message", async (message) => {
      await this.handleMessage(message);
    });

    // Authentication failure
    this.client.on("auth_failure", (message) => {
      console.error("❌ WhatsApp authentication failed:", message);
      console.log("\n💡 Troubleshooting tips:");
      console.log(
        "• Make sure you're scanning with the correct WhatsApp account"
      );
      console.log("• Check your internet connection");
      console.log("• Try restarting the bot");
    });

    // Disconnection handling
    this.client.on("disconnected", (reason) => {
      console.log("📱 WhatsApp disconnected:", reason);
      console.log("🔄 Attempting to reconnect...");
    });

    // Error handling
    this.client.on("error", (error) => {
      console.error("💥 WhatsApp client error:", error);
    });

    // Group join notifications (optional feature)
    this.client.on("group_join", async (notification) => {
      if (this.config.welcomeNewMembers) {
        await this.sendWelcomeMessage(notification.chatId);
      }
    });
  }

  /**
   * Handle incoming messages
   * @param {Object} message - WhatsApp message object
   */
  async handleMessage(message) {
    try {
      // Skip messages from the bot itself
      if (message.fromMe) return;

      // Skip status updates
      if (message.isStatus) return;

      // Get chat info
      const chat = await message.getChat();
      const contact = await message.getContact();
      const isGroup = chat.isGroup;

      // Skip group messages unless bot is mentioned (optional)
      if (isGroup && !this.isBotMentioned(message.body)) {
        return;
      }

      // Extract message text
      let messageText = message.body || "";

      // Handle media messages
      if (message.hasMedia) {
        messageText =
          message.body ||
          "[Media message - I can only respond to text messages]";
      }

      // Clean up group mentions
      if (isGroup) {
        messageText = this.cleanGroupMentions(messageText);
      }

      // Skip empty messages
      if (!messageText.trim()) return;

      // Log interaction
      this.chatbot.logger.info("WhatsApp message received", {
        from: contact.name || contact.number,
        chat: isGroup ? chat.name : "Direct Message",
        isGroup,
        messageLength: messageText.length,
      });

      // Show typing indicator for natural conversation flow
      if (this.config.enableTypingIndicator) {
        await chat.sendStateTyping();
      }

      // Process message with chatbot
      const context = {
        platform: "whatsapp",
        userId: contact.id._serialized,
        userName: contact.name || contact.pushname || "User",
        chatId: chat.id._serialized,
        isGroup,
        groupName: isGroup ? chat.name : null,
      };

      const response = await this.chatbot.processInput(messageText, context);

      // Add response delay for natural feel
      await this.delay(this.config.responseDelay);

      // Format and send response
      await this.sendFormattedResponse(chat, response, context);

      // Handle crisis situations
      if (response.metadata.type === "crisis") {
        await this.handleCrisisResponse(chat, contact, response);
      }
    } catch (error) {
      console.error("Error handling WhatsApp message:", error);

      // Send error response
      try {
        const chat = await message.getChat();
        await chat.sendMessage(
          "😔 I'm sorry, I encountered an error. Please try again in a moment. " +
            "If you're in crisis, please contact emergency services immediately."
        );
      } catch (sendError) {
        console.error("Failed to send error message:", sendError);
      }
    }
  }

  /**
   * Send formatted response to WhatsApp
   * @param {Object} chat - WhatsApp chat object
   * @param {Object} response - Chatbot response
   * @param {Object} context - Message context
   */
  async sendFormattedResponse(chat, response, context) {
    let message = response.message;

    // Split long messages
    if (message.length > this.config.maxMessageLength) {
      const chunks = this.splitMessage(message, this.config.maxMessageLength);
      for (const chunk of chunks) {
        await chat.sendMessage(chunk);
        await this.delay(1000); // Delay between chunks
      }
      return;
    }

    // Add emoji based on emotion for better UX
    message = this.addEmotionalEmoji(message, response.metadata.emotion);

    // Send the message
    await chat.sendMessage(message);

    // Send crisis resources if needed
    if (response.metadata.type === "crisis") {
      await this.delay(2000);
      await this.sendCrisisResources(chat);
    }
  }

  /**
   * Handle crisis response with additional safety measures
   * @param {Object} chat - WhatsApp chat object
   * @param {Object} contact - WhatsApp contact object
   * @param {Object} response - Crisis response
   */
  async handleCrisisResponse(chat, contact, response) {
    // Send immediate crisis resources
    await this.delay(3000);

    const crisisMessage =
      `🆘 *CRISIS RESOURCES* 🆘\n\n` +
      `*Immediate Help:*\n` +
      `🇺🇸 *988* - Suicide & Crisis Lifeline\n` +
      `📱 Text *HOME* to *741741* - Crisis Text Line\n` +
      `🌍 *findahelpline.com* - International Resources\n` +
      `🚑 *911* - Emergency Services\n\n` +
      `*24/7 Support:*\n` +
      `💬 Crisis Text Line: Text HELLO to 741741\n` +
      `🌐 suicidepreventionlifeline.org\n` +
      `📞 SAMHSA: 1-800-662-4357\n\n` +
      `*You are not alone. Help is available.*`;

    await chat.sendMessage(crisisMessage);

    // Log crisis intervention
    this.chatbot.logger.warn("Crisis intervention activated", {
      contact: contact.name || contact.number,
      chat: chat.name || "Direct Message",
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Send crisis resources
   * @param {Object} chat - WhatsApp chat object
   */
  async sendCrisisResources(chat) {
    const resources =
      `🛡️ *Mental Health Resources*\n\n` +
      `*Free & Confidential:*\n` +
      `• National Alliance on Mental Illness (NAMI)\n` +
      `• Mental Health America (MHA)\n` +
      `• Crisis Text Line: Text HOME to 741741\n\n` +
      `*Professional Help:*\n` +
      `• Psychology Today therapist finder\n` +
      `• Your doctor or local mental health clinic\n` +
      `• Employee Assistance Programs (EAP)\n\n` +
      `*Remember: This bot is not a replacement for professional care.*`;

    await chat.sendMessage(resources);
  }

  /**
   * Send welcome message for new group members
   * @param {string} chatId - Chat ID
   */
  async sendWelcomeMessage(chatId) {
    try {
      const chat = await this.client.getChatById(chatId);
      const welcomeMessage =
        `👋 Welcome to the group! I'm a mental health support bot.\n\n` +
        `I'm here to provide:\n` +
        `💙 Emotional support and active listening\n` +
        `🧠 Mental health resources and information\n` +
        `🆘 Crisis intervention when needed\n\n` +
        `Type "help" to learn more about what I can do.\n` +
        `*Note: I'm not a replacement for professional mental health care.*`;

      await chat.sendMessage(welcomeMessage);
    } catch (error) {
      console.error("Failed to send welcome message:", error);
    }
  }

  /**
   * Utility functions
   */

  /**
   * Check if bot is mentioned in group message
   * @param {string} messageBody - Message text
   * @returns {boolean}
   */
  isBotMentioned(messageBody) {
    const mentions = ["@bot", "@mentalhealth", "@support", "mental health bot"];
    return mentions.some((mention) =>
      messageBody.toLowerCase().includes(mention.toLowerCase())
    );
  }

  /**
   * Clean group mentions from message
   * @param {string} messageText - Original message
   * @returns {string} - Cleaned message
   */
  cleanGroupMentions(messageText) {
    return messageText
      .replace(/@\w+\s+/g, "") // Remove @mentions
      .replace(/^\s+|\s+$/g, "") // Trim whitespace
      .replace(/\s+/g, " "); // Normalize spaces
  }

  /**
   * Add emotional emoji to message
   * @param {string} message - Original message
   * @param {string} emotion - Detected emotion
   * @returns {string} - Message with emoji
   */
  addEmotionalEmoji(message, emotion) {
    const emojiMap = {
      sadness: "💙",
      anxiety: "🫂",
      anger: "🌸",
      stress: "🌱",
      loneliness: "🤗",
      hope: "✨",
      joy: "😊",
      fear: "🛡️",
      grief: "💜",
      crisis: "🆘",
    };

    const emoji = emojiMap[emotion] || "💬";
    return `${emoji} ${message}`;
  }

  /**
   * Split long messages into chunks
   * @param {string} message - Long message
   * @param {number} maxLength - Maximum length per chunk
   * @returns {Array} - Array of message chunks
   */
  splitMessage(message, maxLength) {
    const chunks = [];
    let currentChunk = "";

    const sentences = message.split(". ");

    for (const sentence of sentences) {
      if ((currentChunk + sentence + ". ").length <= maxLength) {
        currentChunk += sentence + ". ";
      } else {
        if (currentChunk) {
          chunks.push(currentChunk.trim());
          currentChunk = sentence + ". ";
        } else {
          // Handle very long sentences
          chunks.push(sentence.substring(0, maxLength - 3) + "...");
        }
      }
    }

    if (currentChunk) {
      chunks.push(currentChunk.trim());
    }

    return chunks;
  }

  /**
   * Ensure media directory exists
   */
  ensureMediaDirectory() {
    if (!fs.existsSync(this.config.mediaPath)) {
      fs.mkdirSync(this.config.mediaPath, { recursive: true });
    }
  }

  /**
   * Add delay for natural conversation flow
   * @param {number} ms - Milliseconds to delay
   */
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Start the WhatsApp bot
   */
  async start() {
    try {
      console.log("🚀 Starting WhatsApp Mental Health Bot...");
      console.log("════════════════════════════════════════");

      await this.client.initialize();
    } catch (error) {
      console.error("❌ Failed to start WhatsApp bot:", error);
      console.log("\n💡 Troubleshooting:");
      console.log("• Check your internet connection");
      console.log("• Ensure Chrome/Chromium is installed");
      console.log("• Try clearing the .wwebjs_auth folder");
      process.exit(1);
    }
  }

  /**
   * Stop the WhatsApp bot
   */
  async stop() {
    try {
      console.log("\n🛑 Stopping WhatsApp bot...");
      await this.client.destroy();
      console.log("✅ WhatsApp bot stopped successfully");
    } catch (error) {
      console.error("Error stopping WhatsApp bot:", error);
    }
  }

  /**
   * Get bot statistics
   * @returns {Object} - Bot statistics
   */
  getStats() {
    return {
      chatbot: this.chatbot.getStats(),
      whatsapp: {
        isReady: this.client.info ? true : false,
        connectionState: this.client.info?.wid || "Disconnected",
        activeChats: this.activeConversations.size,
      },
    };
  }
}

// Handle graceful shutdown
process.on("SIGINT", async () => {
  console.log("\n🛑 Received shutdown signal...");
  if (global.whatsappBot) {
    await global.whatsappBot.stop();
  }
  process.exit(0);
});

process.on("SIGTERM", async () => {
  console.log("\n🛑 Received termination signal...");
  if (global.whatsappBot) {
    await global.whatsappBot.stop();
  }
  process.exit(0);
});

// Export for testing and module usage
module.exports = WhatsAppBot;

// Run if this file is executed directly
if (require.main === module) {
  (async () => {
    const bot = new WhatsAppBot();
    global.whatsappBot = bot;
    await bot.start();
  })().catch((error) => {
    console.error("Fatal error:", error);
    process.exit(1);
  });
}

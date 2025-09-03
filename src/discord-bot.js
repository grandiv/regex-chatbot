/**
 * Discord Bot Integration for Mental Health Support Chatbot
 * Integrates the regex-based chatbot with Discord using discord.js
 */

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActivityType,
} = require("discord.js");
const ChatBot = require("./chatbot/ChatBot");
require("dotenv").config();

class DiscordBot {
  constructor() {
    // Initialize Discord client with necessary intents
    this.client = new Client({
      intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages,
      ],
    });

    // Initialize our chatbot
    this.chatbot = new ChatBot({
      name: "Discord Mental Health Bot",
      logLevel: process.env.LOG_LEVEL || "info",
      silent: false,
    });

    // Track active conversations
    this.activeConversations = new Map();

    // Bot configuration
    this.config = {
      prefix: process.env.BOT_PREFIX || "!",
      mentionPattern: null, // Will be set after login
      responseDelay: 1000,
      maxMessageLength: 2000,
    };

    this.setupEventHandlers();
  }

  setupEventHandlers() {
    // Bot ready event
    this.client.once("ready", () => {
      console.log(
        `🤖 ${this.client.user.tag} is now online and ready to help!`
      );
      console.log(`📊 Connected to ${this.client.guilds.cache.size} servers`);

      // Set bot status
      this.client.user.setActivity("mental health support 💙", {
        type: ActivityType.Listening,
      });

      // Set mention pattern
      this.config.mentionPattern = new RegExp(`<@!?${this.client.user.id}>`);
    });

    // Message handling
    this.client.on("messageCreate", async (message) => {
      await this.handleMessage(message);
    });

    // Error handling
    this.client.on("error", (error) => {
      console.error("Discord client error:", error);
    });

    // Warning handling
    this.client.on("warn", (warning) => {
      console.warn("Discord client warning:", warning);
    });
  }

  async handleMessage(message) {
    try {
      // Ignore bot messages and system messages
      if (message.author.bot || message.system) return;

      // Check if bot should respond
      if (!this.shouldRespond(message)) return;

      // Show typing indicator
      await message.channel.sendTyping();

      // Get or create conversation context
      const context = this.getConversationContext(message);

      // Clean the message content (remove mentions, etc.)
      const cleanedContent = this.cleanMessageContent(message.content);

      // Process through chatbot
      const response = await this.chatbot.processInput(cleanedContent, context);

      // Send response to Discord
      await this.sendResponse(message, response);

      // Update conversation tracking
      this.updateConversationTracking(message.author.id, response);
    } catch (error) {
      console.error("Error handling Discord message:", error);

      // Send error response
      try {
        await message.reply({
          content:
            "I'm having trouble processing that right now, but I'm still here to listen. Can you try again?",
          allowedMentions: { repliedUser: false },
        });
      } catch (replyError) {
        console.error("Error sending error response:", replyError);
      }
    }
  }

  shouldRespond(message) {
    // Respond to direct messages
    if (message.channel.type === 1) {
      // DM channel
      return true;
    }

    // Respond to mentions
    if (
      this.config.mentionPattern &&
      this.config.mentionPattern.test(message.content)
    ) {
      return true;
    }

    // Respond to prefix commands
    if (message.content.startsWith(this.config.prefix)) {
      return true;
    }

    return false;
  }

  getConversationContext(message) {
    return {
      platform: "discord",
      userId: message.author.id,
      username: message.author.username,
      channelId: message.channel.id,
      channelType: message.channel.type,
      guildId: message.guild?.id || null,
      timestamp: message.createdTimestamp,
    };
  }

  cleanMessageContent(content) {
    return content
      .replace(this.config.mentionPattern || /<@!?\d+>/g, "") // Remove mentions
      .replace(new RegExp(`^\\${this.config.prefix}`), "") // Remove prefix
      .trim();
  }

  async sendResponse(message, response) {
    const isEmergency = response.metadata.type === "crisis";
    const isDM = message.channel.type === 1;

    // For crisis situations, send immediate emergency information
    if (isEmergency) {
      await this.sendCrisisResponse(message, response);
      return;
    }

    // Create embed for better formatting
    const embed = this.createResponseEmbed(response, message.author);

    // Split long messages if necessary
    const content = this.splitLongMessage(response.message);

    try {
      if (content.length === 1) {
        // Single message
        await message.reply({
          embeds: [embed],
          allowedMentions: { repliedUser: false },
        });
      } else {
        // Multiple messages for long responses
        await message.reply({
          content: content[0],
          allowedMentions: { repliedUser: false },
        });

        for (let i = 1; i < content.length; i++) {
          await message.channel.send(content[i]);
        }
      }
    } catch (error) {
      // Fallback to simple text message
      console.warn(
        "Failed to send embed, falling back to text:",
        error.message
      );
      await message.reply({
        content: response.message.substring(0, 2000),
        allowedMentions: { repliedUser: false },
      });
    }
  }

  createResponseEmbed(response, user) {
    const emotionColors = {
      sadness: 0x6b73ff, // Soft blue
      anxiety: 0xffb347, // Soft orange
      anger: 0xff6b6b, // Soft red
      happiness: 0x4ecdc4, // Soft teal
      stress: 0xffe66d, // Soft yellow
      loneliness: 0x95a5a6, // Soft gray
      hope: 0x98d8c8, // Soft green
      crisis: 0xff4757, // Urgent red
      default: 0x7289da, // Discord blurple
    };

    const color =
      emotionColors[response.metadata.emotion] || emotionColors.default;

    const embed = new EmbedBuilder()
      .setColor(color)
      .setDescription(response.message)
      .setTimestamp(response.timestamp);

    // Add emotion indicator if detected
    if (response.metadata.emotion && response.metadata.emotion !== "general") {
      const emotionEmojis = {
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

      const emoji = emotionEmojis[response.metadata.emotion] || "💙";
      embed.setAuthor({
        name: `${emoji} Mental Health Support Bot`,
        iconURL: this.client.user.displayAvatarURL(),
      });
    }

    return embed;
  }

  async sendCrisisResponse(message, response) {
    const emergencyEmbed = new EmbedBuilder()
      .setColor(0xff4757) // Urgent red
      .setTitle("🚨 Crisis Support Resources")
      .setDescription(response.message)
      .addFields([
        {
          name: "🇺🇸 United States",
          value:
            "**988** - Suicide & Crisis Lifeline\n**Text HOME to 741741** - Crisis Text Line",
          inline: true,
        },
        {
          name: "🌍 International",
          value:
            "[Find a Helpline](https://findahelpline.com)\n[Befrienders Worldwide](https://www.befrienders.org)",
          inline: true,
        },
        {
          name: "🚑 Emergency",
          value:
            "If you are in immediate danger,\ncall your local emergency number",
          inline: false,
        },
      ])
      .setFooter({
        text: "You are not alone. Professional help is available 24/7.",
        iconURL: this.client.user.displayAvatarURL(),
      })
      .setTimestamp();

    await message.reply({
      embeds: [emergencyEmbed],
      allowedMentions: { repliedUser: false },
    });
  }

  splitLongMessage(content) {
    if (content.length <= this.config.maxMessageLength) {
      return [content];
    }

    const messages = [];
    let currentMessage = "";

    const sentences = content.split(". ");

    for (const sentence of sentences) {
      if (
        (currentMessage + sentence + ". ").length <=
        this.config.maxMessageLength
      ) {
        currentMessage += sentence + ". ";
      } else {
        if (currentMessage) {
          messages.push(currentMessage.trim());
          currentMessage = sentence + ". ";
        } else {
          // Single sentence is too long, force split
          messages.push(
            sentence.substring(0, this.config.maxMessageLength - 3) + "..."
          );
          currentMessage =
            "..." + sentence.substring(this.config.maxMessageLength - 3) + ". ";
        }
      }
    }

    if (currentMessage) {
      messages.push(currentMessage.trim());
    }

    return messages;
  }

  updateConversationTracking(userId, response) {
    if (!this.activeConversations.has(userId)) {
      this.activeConversations.set(userId, {
        startTime: new Date(),
        messageCount: 0,
        lastEmotion: null,
      });
    }

    const conversation = this.activeConversations.get(userId);
    conversation.messageCount++;
    conversation.lastEmotion = response.metadata.emotion;
    conversation.lastActivity = new Date();
  }

  getActiveConversationsCount() {
    return this.activeConversations.size;
  }

  getGlobalStats() {
    const stats = this.chatbot.getStats();
    return {
      ...stats,
      connectedServers: this.client.guilds.cache.size,
      activeConversations: this.activeConversations.size,
      uptime: this.client.uptime,
    };
  }

  async start() {
    try {
      console.log("🚀 Starting Discord Mental Health Support Bot...");

      if (!process.env.DISCORD_TOKEN) {
        throw new Error("DISCORD_TOKEN is required in environment variables");
      }

      await this.client.login(process.env.DISCORD_TOKEN);
    } catch (error) {
      console.error("❌ Failed to start Discord bot:", error.message);

      if (error.message.includes("TOKEN_INVALID")) {
        console.error("Please check your DISCORD_TOKEN in the .env file");
      }

      process.exit(1);
    }
  }

  async shutdown() {
    console.log("🛑 Shutting down Discord bot...");

    this.chatbot.shutdown();
    await this.client.destroy();

    console.log("✅ Discord bot shutdown complete");
  }
}

// Start the Discord bot if this file is run directly
if (require.main === module) {
  const discordBot = new DiscordBot();

  // Graceful shutdown handling
  process.on("SIGINT", async () => {
    console.log("\n🛑 Received SIGINT, shutting down gracefully...");
    await discordBot.shutdown();
    process.exit(0);
  });

  process.on("SIGTERM", async () => {
    console.log("\n🛑 Received SIGTERM, shutting down gracefully...");
    await discordBot.shutdown();
    process.exit(0);
  });

  // Handle uncaught exceptions
  process.on("uncaughtException", async (error) => {
    console.error("❌ Uncaught Exception:", error);
    await discordBot.shutdown();
    process.exit(1);
  });

  process.on("unhandledRejection", async (reason, promise) => {
    console.error("❌ Unhandled Rejection at:", promise, "reason:", reason);
    await discordBot.shutdown();
    process.exit(1);
  });

  // Start the bot
  discordBot.start();
}

module.exports = DiscordBot;

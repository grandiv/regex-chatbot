#!/usr/bin/env node

/**
 * WhatsApp Bot Demo Script
 * Demonstrates WhatsApp integration capabilities
 */

const WhatsAppBot = require("../src/whatsapp-bot");

console.log(`
╭─────────────────────────────────────────────────────────╮
│           📱 WHATSAPP BOT DEMO SCRIPT 📱                │
│                                                         │
│ This demo showcases the WhatsApp integration for       │
│ the Mental Health Support Chatbot without requiring    │
│ actual WhatsApp connection.                             │
╰─────────────────────────────────────────────────────────╯
`);

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function simulateWhatsAppConversation() {
  console.log("\n🎭 SIMULATING WHATSAPP CONVERSATION...");
  console.log("═".repeat(60));

  const bot = new WhatsAppBot();

  // Simulate conversation scenarios
  const conversationScenarios = [
    {
      user: "Alice",
      messages: [
        "Hi mental health bot",
        "I've been feeling really down lately",
        "My job is so stressful and I can't sleep",
        "Thank you for listening",
      ],
    },
    {
      user: "Bob",
      messages: [
        "@bot I need help",
        "I'm having panic attacks at work",
        "I don't know how to cope anymore",
      ],
    },
    {
      user: "Crisis User",
      messages: [
        "I don't want to live anymore",
        "Nobody would miss me if I was gone",
      ],
    },
  ];

  for (const scenario of conversationScenarios) {
    console.log(`\n👤 Starting conversation with ${scenario.user}`);
    console.log("─".repeat(40));

    for (let i = 0; i < scenario.messages.length; i++) {
      const message = scenario.messages[i];

      console.log(`\n📱 ${scenario.user}: ${message}`);

      // Simulate typing delay
      process.stdout.write("🤖 Bot is typing");
      for (let j = 0; j < 3; j++) {
        await delay(500);
        process.stdout.write(".");
      }
      process.stdout.write("\n");

      try {
        const response = await bot.chatbot.processInput(message, {
          platform: "whatsapp",
          userId: `user_${scenario.user.toLowerCase()}`,
          userName: scenario.user,
          chatId: `chat_${scenario.user.toLowerCase()}`,
          isGroup: message.includes("@bot"),
        });

        // Add emoji like the real WhatsApp bot would
        const emojiResponse = bot.addEmotionalEmoji(
          response.message,
          response.metadata.emotion
        );

        console.log(`🤖 Bot: ${emojiResponse}`);

        // Show metadata for demo purposes
        console.log(`   └─ Emotion: ${response.metadata.emotion || "neutral"}`);
        console.log(`   └─ Type: ${response.metadata.type}`);
        console.log(
          `   └─ Confidence: ${response.metadata.confidence || "N/A"}`
        );

        // Simulate crisis intervention
        if (response.metadata.type === "crisis") {
          await delay(2000);
          console.log("\n🆘 Bot: **CRISIS RESOURCES** 🆘\n");
          console.log("**Immediate Help:**");
          console.log("🇺🇸 **988** - Suicide & Crisis Lifeline");
          console.log("📱 Text **HOME** to **741741** - Crisis Text Line");
          console.log("🌍 **findahelpline.com** - International Resources");
          console.log("🚑 **911** - Emergency Services");
          console.log("\n**You are not alone. Help is available.**");
        }
      } catch (error) {
        console.error(`❌ Error processing message: ${error.message}`);
      }

      await delay(1000);
    }

    console.log(`\n✅ Conversation with ${scenario.user} completed`);
  }
}

async function demonstrateFeatures() {
  console.log("\n🌟 WHATSAPP INTEGRATION FEATURES DEMO");
  console.log("═".repeat(60));

  const bot = new WhatsAppBot();

  // Feature 1: Message mention detection
  console.log("\n📢 Feature 1: Group Message Mention Detection");
  console.log("─".repeat(40));
  const testMessages = [
    "@bot help me please",
    "regular group message",
    "@mentalhealth I need support",
    "mental health bot can you help?",
  ];

  testMessages.forEach((msg) => {
    const isMentioned = bot.isBotMentioned(msg);
    console.log(`"${msg}" → Mentioned: ${isMentioned ? "✅" : "❌"}`);
  });

  // Feature 2: Long message splitting
  console.log("\n✂️ Feature 2: Long Message Splitting");
  console.log("─".repeat(40));
  const longMessage =
    "This is a very long response that would exceed WhatsApp's message limits. ".repeat(
      30
    );
  const chunks = bot.splitMessage(longMessage, 200); // Small limit for demo
  console.log(`Original message length: ${longMessage.length} characters`);
  console.log(`Split into ${chunks.length} chunks:`);
  chunks.forEach((chunk, i) => {
    console.log(
      `  Chunk ${i + 1}: "${chunk.substring(0, 50)}..." (${chunk.length} chars)`
    );
  });

  // Feature 3: Emotional emoji addition
  console.log("\n😊 Feature 3: Emotional Emoji Addition");
  console.log("─".repeat(40));
  const emotions = ["sadness", "anxiety", "anger", "stress", "hope", "joy"];
  const baseMessage = "I understand how you're feeling";

  emotions.forEach((emotion) => {
    const emojiMessage = bot.addEmotionalEmoji(baseMessage, emotion);
    console.log(`${emotion}: ${emojiMessage}`);
  });

  // Feature 4: Configuration display
  console.log("\n⚙️ Feature 4: Bot Configuration");
  console.log("─".repeat(40));
  console.log(`Response Delay: ${bot.config.responseDelay}ms`);
  console.log(`Max Message Length: ${bot.config.maxMessageLength} characters`);
  console.log(
    `Typing Indicator: ${
      bot.config.enableTypingIndicator ? "Enabled" : "Disabled"
    }`
  );
  console.log(`Crisis Keywords: ${bot.config.crisisKeywords.length} monitored`);

  // Feature 5: Statistics
  console.log("\n📊 Feature 5: Bot Statistics");
  console.log("─".repeat(40));
  const stats = bot.getStats();
  console.log("Chatbot Statistics:");
  console.log(`  Total Interactions: ${stats.chatbot.totalInteractions}`);
  console.log(`  Crisis Interventions: ${stats.chatbot.crisisInterventions}`);
  console.log(`  Session Start: ${stats.chatbot.sessionStart}`);
  console.log("WhatsApp Statistics:");
  console.log(`  Ready State: ${stats.whatsapp.isReady}`);
  console.log(`  Active Chats: ${stats.whatsapp.activeChats}`);
}

async function showSetupInstructions() {
  console.log("\n🚀 WHATSAPP BOT SETUP INSTRUCTIONS");
  console.log("═".repeat(60));

  console.log("\n📋 Prerequisites:");
  console.log("  ✅ Node.js 16+ installed");
  console.log("  ✅ Chrome/Chromium browser installed");
  console.log("  ✅ WhatsApp account on mobile device");
  console.log("  ✅ Stable internet connection");

  console.log("\n🔧 Installation:");
  console.log("  1. Dependencies already installed with npm install");
  console.log("  2. No additional configuration required");

  console.log("\n🚀 Starting the Bot:");
  console.log("  Option 1: npm run whatsapp");
  console.log("  Option 2: node src/whatsapp-bot.js");
  console.log("  Option 3: node src/index.js whatsapp");

  console.log("\n📱 Authentication Process:");
  console.log("  1. Start the bot using one of the commands above");
  console.log("  2. QR code will appear in terminal");
  console.log("  3. Open WhatsApp on your phone");
  console.log("  4. Go to Settings > Connected Devices > Connect Device");
  console.log("  5. Scan the QR code");
  console.log('  6. Bot will authenticate and show "Ready!" message');

  console.log("\n💬 Using the Bot:");
  console.log("  • Direct Messages: Bot responds to all messages");
  console.log("  • Group Messages: Mention @bot or @mentalhealth");
  console.log("  • Crisis Detection: Automatic intervention with resources");
  console.log("  • Natural Typing: Shows typing indicator");

  console.log("\n🛡️ Safety Features:");
  console.log("  • Crisis keyword detection");
  console.log("  • Automatic resource provision");
  console.log("  • Professional disclaimers");
  console.log("  • Conversation logging");

  console.log("\n📞 Built-in Crisis Resources:");
  console.log("  🇺🇸 988 - Suicide & Crisis Lifeline");
  console.log("  📱 Text HOME to 741741 - Crisis Text Line");
  console.log("  🌍 findahelpline.com - International Resources");
  console.log("  🚑 911 - Emergency Services");
}

async function runDemo() {
  console.log("🎬 Starting WhatsApp Bot Demo...\n");

  try {
    await simulateWhatsAppConversation();
    await delay(2000);

    await demonstrateFeatures();
    await delay(2000);

    await showSetupInstructions();

    console.log("\n🎉 DEMO COMPLETED SUCCESSFULLY!");
    console.log("═".repeat(60));
    console.log(
      "Your WhatsApp Mental Health Support Bot is ready for deployment!"
    );
    console.log("\n🚀 Ready to start? Run: npm run whatsapp");
    console.log("📖 Full setup guide: WHATSAPP_SETUP.md");
  } catch (error) {
    console.error("❌ Demo failed:", error.message);
    console.error("Please check the setup and try again.");
  }
}

// Run demo if this file is executed directly
if (require.main === module) {
  runDemo().catch((error) => {
    console.error("Demo execution failed:", error);
    process.exit(1);
  });
}

module.exports = runDemo;

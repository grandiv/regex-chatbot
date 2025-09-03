/**
 * Main entry point for the Mental Health Support Chatbot
 * Provides options to run in different modes
 */

const ChatBot = require("./chatbot/ChatBot");
const CLIInterface = require("./cli");
const DiscordBot = require("./discord-bot");
const WhatsAppBot = require("./whatsapp-bot");
require("dotenv").config();

function showUsage() {
  console.log(`
╭─────────────────────────────────────────────────────────╮
│              🤖 Mental Health Support Bot               │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Usage: node src/index.js [mode]                        │
│                                                         │
│ Available modes:                                        │
│   cli      - Run in command line interface mode        │
│   discord  - Run as Discord bot                        │
│   whatsapp - Run as WhatsApp bot                       │
│   test     - Run quick test of core functionality      │
│                                                         │
│ Examples:                                               │
│   node src/index.js cli                               │
│   node src/index.js discord                           │
│   node src/index.js whatsapp                          │
│   npm run cli                                          │
│   npm run discord                                      │
│   npm run whatsapp                                     │
│                                                         │
│ Setup Requirements:                                     │
│   Discord:  Add DISCORD_TOKEN to .env file            │
│   WhatsApp: Scan QR code with WhatsApp mobile app     │
│                                                         │
╰─────────────────────────────────────────────────────────╯
  `);
}

async function runTest() {
  console.log("🧪 Running quick functionality test...\n");

  const bot = new ChatBot({
    name: "Test Bot",
    silent: true,
  });

  const testInputs = [
    "Hello",
    "I feel really sad today",
    "I'm so anxious about work",
    "My relationship is falling apart",
    "Thank you for listening",
  ];

  for (const input of testInputs) {
    console.log(`👤 User: ${input}`);

    try {
      const response = await bot.processInput(input, { platform: "test" });
      console.log(`🤖 Bot: ${response.message}`);
      console.log(
        `   └─ Emotion: ${response.metadata.emotion || "none"}, Type: ${
          response.metadata.type
        }\n`
      );
    } catch (error) {
      console.error(`❌ Error: ${error.message}\n`);
    }
  }

  console.log("📊 Final Stats:");
  console.log(bot.getStats());
  console.log("\n✅ Test completed successfully!");
}

async function main() {
  const mode = process.argv[2]?.toLowerCase();

  switch (mode) {
    case "cli":
      console.log("🚀 Starting CLI mode...");
      const cli = new CLIInterface();
      cli.start();
      break;

    case "discord":
      console.log("🚀 Starting Discord bot mode...");
      const discordBot = new DiscordBot();
      await discordBot.start();
      break;

    case "whatsapp":
      console.log("🚀 Starting WhatsApp bot mode...");
      const whatsappBot = new WhatsAppBot();
      await whatsappBot.start();
      break;

    case "test":
      await runTest();
      process.exit(0);
      break;

    case "help":
    case "--help":
    case "-h":
      showUsage();
      process.exit(0);
      break;

    default:
      console.log("❌ Invalid or missing mode parameter.\n");
      showUsage();
      process.exit(1);
  }
}

// Run if this file is executed directly
if (require.main === module) {
  main().catch((error) => {
    console.error("❌ Fatal error:", error.message);
    process.exit(1);
  });
}

module.exports = {
  ChatBot,
  CLIInterface,
  DiscordBot,
  WhatsAppBot,
};

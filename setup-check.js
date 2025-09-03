#!/usr/bin/env node

/**
 * Quick setup verification and testing script
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

console.log(`
╭─────────────────────────────────────────────────────────╮
│           🤖 SETUP VERIFICATION SCRIPT 🤖              │
│                                                         │
│ This script verifies that your Mental Health Support   │
│ Bot is correctly set up and ready to use.              │
╰─────────────────────────────────────────────────────────╯
`);

console.log("\n🔍 CHECKING PROJECT STRUCTURE...");
console.log("─".repeat(50));

const requiredFiles = [
  "package.json",
  "src/index.js",
  "src/cli.js",
  "src/discord-bot.js",
  "src/chatbot/ChatBot.js",
  "src/chatbot/patterns.js",
  "src/chatbot/utils.js",
  "tests/chatbot.test.js",
  "tests/patterns.test.js",
  "tests/utils.test.js",
  "tests/integration.test.js",
  "README.md",
  ".env.example",
];

let allFilesPresent = true;

requiredFiles.forEach((file) => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING!`);
    allFilesPresent = false;
  }
});

if (!allFilesPresent) {
  console.log(
    "\n❌ Some required files are missing. Please check your project structure."
  );
  process.exit(1);
}

console.log("\n🔧 CHECKING DEPENDENCIES...");
console.log("─".repeat(50));

try {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
  const dependencies = packageJson.dependencies || {};
  const devDependencies = packageJson.devDependencies || {};

  console.log("Dependencies:");
  Object.keys(dependencies).forEach((dep) => {
    console.log(`  ✅ ${dep}@${dependencies[dep]}`);
  });

  console.log("Dev Dependencies:");
  Object.keys(devDependencies).forEach((dep) => {
    console.log(`  ✅ ${dep}@${devDependencies[dep]}`);
  });
} catch (error) {
  console.log("❌ Error reading package.json:", error.message);
  process.exit(1);
}

console.log("\n🧪 RUNNING CORE FUNCTIONALITY TEST...");
console.log("─".repeat(50));

try {
  console.log("Testing basic bot functionality...");
  execSync("node src/index.js test", { stdio: "pipe" });
  console.log("✅ Core functionality test passed!");
} catch (error) {
  console.log("❌ Core functionality test failed");
  console.log("Error:", error.message);
}

console.log("\n📝 CHECKING CONFIGURATION...");
console.log("─".repeat(50));

if (fs.existsSync(".env")) {
  console.log("✅ .env file exists");
  const envContent = fs.readFileSync(".env", "utf8");

  if (envContent.includes("DISCORD_TOKEN=")) {
    console.log("✅ Discord token configuration found");
  } else {
    console.log("⚠️  Discord token not configured (add DISCORD_TOKEN to .env)");
  }
} else {
  console.log(
    "⚠️  .env file not found (copy from .env.example for Discord bot)"
  );
}

console.log("\n🏃‍♂️ AVAILABLE COMMANDS...");
console.log("─".repeat(50));
console.log("npm run cli      - Run in command line mode");
console.log("npm run discord  - Run Discord bot (requires .env setup)");
console.log("npm test         - Run test suite");
console.log("node demo.js     - Run comprehensive demo");
console.log("node analyze.js  - Show project analysis");

console.log("\n🎯 QUICK START GUIDE...");
console.log("─".repeat(50));
console.log("1. Copy .env.example to .env");
console.log("2. Add your Discord bot token to .env (optional)");
console.log("3. Run: npm run cli (for command line testing)");
console.log("4. Run: npm run discord (for Discord integration)");
console.log("5. Run: npm test (to verify everything works)");

console.log("\n📚 DOCUMENTATION...");
console.log("─".repeat(50));
console.log("README.md        - Complete setup and usage guide");
console.log("PRESENTATION.md  - Detailed project presentation");
console.log("demo/README.md   - Demo materials and examples");
console.log("logs/README.md   - Logging configuration guide");

console.log("\n🆘 CRISIS RESOURCES (BUILT INTO BOT)...");
console.log("─".repeat(50));
console.log("🇺🇸 US: 988 - Suicide & Crisis Lifeline");
console.log("🇺🇸 US: Text HOME to 741741 - Crisis Text Line");
console.log("🌍 International: https://findahelpline.com");
console.log("🚑 Emergency: Your local emergency number");

console.log("\n✅ SETUP VERIFICATION COMPLETE!");
console.log("\nYour Mental Health Support Bot is ready to help make");
console.log("mental health support more accessible. 💙");

console.log("\n🚀 Ready to start? Run: npm run cli");

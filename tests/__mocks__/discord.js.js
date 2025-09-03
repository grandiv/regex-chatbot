/**
 * Mock for discord.js library for testing
 */

const EventEmitter = require("events");

class MockClient extends EventEmitter {
  constructor(options) {
    super();
    this.options = options;
    this.user = {
      id: "mock-bot-id",
      tag: "MockBot#1234",
      displayAvatarURL: () => "https://example.com/avatar.png",
    };
    this.guilds = {
      cache: new Map(),
    };
    this.uptime = 12345;
  }

  async login(token) {
    if (!token || token === "invalid") {
      throw new Error("TOKEN_INVALID");
    }

    // Simulate successful login
    setTimeout(() => {
      this.emit("ready");
    }, 10);

    return token;
  }

  async destroy() {
    this.emit("disconnect");
  }
}

class MockMessage {
  constructor(content, author = null, channel = null) {
    this.content = content;
    this.author = author || {
      id: "user-123",
      username: "TestUser",
      bot: false,
    };
    this.channel = channel || {
      id: "channel-123",
      type: 0, // Guild text channel
      send: jest.fn().mockResolvedValue({}),
      sendTyping: jest.fn().mockResolvedValue({}),
    };
    this.guild = {
      id: "guild-123",
    };
    this.createdTimestamp = Date.now();
    this.system = false;

    this.reply = jest.fn().mockResolvedValue({});
  }
}

class MockEmbedBuilder {
  constructor() {
    this.data = {};
  }

  setColor(color) {
    this.data.color = color;
    return this;
  }

  setDescription(description) {
    this.data.description = description;
    return this;
  }

  setTimestamp(timestamp) {
    this.data.timestamp = timestamp;
    return this;
  }

  setAuthor(author) {
    this.data.author = author;
    return this;
  }

  setTitle(title) {
    this.data.title = title;
    return this;
  }

  addFields(fields) {
    this.data.fields = fields;
    return this;
  }

  setFooter(footer) {
    this.data.footer = footer;
    return this;
  }
}

const GatewayIntentBits = {
  Guilds: 1,
  GuildMessages: 512,
  MessageContent: 32768,
  DirectMessages: 4096,
};

const ActivityType = {
  Playing: 0,
  Streaming: 1,
  Listening: 2,
  Watching: 3,
  Custom: 4,
  Competing: 5,
};

module.exports = {
  Client: MockClient,
  EmbedBuilder: MockEmbedBuilder,
  GatewayIntentBits,
  ActivityType,

  // Export mock classes for testing
  MockMessage,
  MockClient,
};

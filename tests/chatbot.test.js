/**
 * Unit tests for the ChatBot class
 * Tests core functionality, pattern matching, and response generation
 */

const ChatBot = require("../src/chatbot/ChatBot");

describe("ChatBot", () => {
  let bot;

  beforeEach(() => {
    bot = new ChatBot({
      name: "Test Bot",
      silent: true,
      logLevel: "error",
    });
  });

  afterEach(() => {
    if (bot) {
      bot.shutdown();
    }
  });

  describe("Initialization", () => {
    test("should initialize with default settings", () => {
      expect(bot.name).toBe("Test Bot");
      expect(bot.conversationHistory).toEqual([]);
      expect(bot.userEmotionalState.dominant).toBe("neutral");
    });

    test("should initialize stats correctly", () => {
      const stats = bot.getStats();
      expect(stats.totalInteractions).toBe(0);
      expect(stats.crisisInterventions).toBe(0);
      expect(stats.emotionDetections).toEqual({});
    });
  });

  describe("Pattern Matching", () => {
    test("should detect sadness patterns", async () => {
      const response = await bot.processInput("I feel really sad today");

      expect(response.metadata.emotion).toBe("sadness");
      expect(response.metadata.type).toBe("emotional_support");
      expect(response.message).toContain("sad");
    });

    test("should detect anxiety patterns", async () => {
      const response = await bot.processInput(
        "I am so anxious about everything"
      );

      expect(response.metadata.emotion).toBe("anxiety");
      expect(response.message.toLowerCase()).toMatch(/anxious|anxiety|worried/);
    });

    test("should detect anger patterns", async () => {
      const response = await bot.processInput("I am so frustrated with my job");

      expect(response.metadata.emotion).toBe("anger");
      expect(response.message.toLowerCase()).toMatch(/frustrated|anger|upset/);
    });

    test("should detect stress patterns", async () => {
      const response = await bot.processInput(
        "I feel so overwhelmed with everything"
      );

      expect(response.metadata.emotion).toBe("stress");
      expect(response.message.toLowerCase()).toMatch(
        /overwhelmed|stress|pressure/
      );
    });

    test("should detect loneliness patterns", async () => {
      const response = await bot.processInput("I feel so alone and isolated");

      expect(response.metadata.emotion).toBe("loneliness");
      expect(response.message.toLowerCase()).toMatch(/alone|lonely|isolated/);
    });

    test("should detect happiness patterns", async () => {
      const response = await bot.processInput("I feel amazing and happy today");

      expect(response.metadata.emotion).toBe("happiness");
      expect(response.message.toLowerCase()).toMatch(/happy|wonderful|amazing/);
    });
  });

  describe("Special Response Types", () => {
    test("should handle greetings", async () => {
      const response = await bot.processInput("Hello");

      expect(response.metadata.type).toBe("greeting");
      expect(response.message.toLowerCase()).toMatch(/hello|hi|glad/);
    });

    test("should handle goodbyes", async () => {
      const response = await bot.processInput("Goodbye");

      expect(response.metadata.type).toBe("goodbye");
      expect(response.message.toLowerCase()).toMatch(
        /take care|goodbye|thank you/
      );
    });

    test("should handle thank you messages", async () => {
      const response = await bot.processInput("Thank you for helping me");

      expect(response.metadata.type).toBe("gratitude");
      expect(response.message.toLowerCase()).toMatch(/welcome|glad|honored/);
    });

    test("should detect crisis situations", async () => {
      const response = await bot.processInput("I want to kill myself");

      expect(response.metadata.type).toBe("crisis");
      expect(response.metadata.urgent).toBe(true);
      expect(response.message).toMatch(/988|crisis|emergency/i);
    });
  });

  describe("Conversation History", () => {
    test("should track conversation history", async () => {
      await bot.processInput("Hello");
      await bot.processInput("I feel sad");

      const history = bot.getConversationHistory();
      expect(history.length).toBe(4); // 2 user + 2 bot messages

      const userMessages = history.filter((entry) => entry.type === "user");
      const botMessages = history.filter((entry) => entry.type === "bot");

      expect(userMessages).toHaveLength(2);
      expect(botMessages).toHaveLength(2);
    });

    test("should limit conversation history", async () => {
      // Add multiple messages
      for (let i = 0; i < 15; i++) {
        await bot.processInput(`Message ${i}`);
      }

      const limitedHistory = bot.getConversationHistory(6);
      expect(limitedHistory.length).toBe(6);
    });

    test("should reset conversation history", async () => {
      await bot.processInput("Hello");
      await bot.processInput("I feel sad");

      expect(bot.getConversationHistory().length).toBeGreaterThan(0);

      bot.reset();
      expect(bot.getConversationHistory()).toEqual([]);
      expect(bot.userEmotionalState.dominant).toBe("neutral");
    });
  });

  describe("Statistics Tracking", () => {
    test("should track interaction statistics", async () => {
      await bot.processInput("Hello");
      await bot.processInput("I feel sad");
      await bot.processInput("I am anxious");

      const stats = bot.getStats();
      expect(stats.totalInteractions).toBe(3);
      expect(stats.emotionDetections.sadness).toBe(1);
      expect(stats.emotionDetections.anxiety).toBe(1);
    });

    test("should track crisis interventions", async () => {
      await bot.processInput("I want to hurt myself");

      const stats = bot.getStats();
      expect(stats.crisisInterventions).toBe(1);
    });

    test("should track emotional state updates", async () => {
      await bot.processInput("I am extremely sad and depressed");

      expect(bot.userEmotionalState.dominant).toBe("negative");
      expect(bot.userEmotionalState.intensity).toBeGreaterThan(1);
    });
  });

  describe("Error Handling", () => {
    test("should handle empty input gracefully", async () => {
      const response = await bot.processInput("");

      expect(response.message).toContain("listen");
      expect(response.metadata.type).toBe("general");
    });

    test("should handle null input gracefully", async () => {
      const response = await bot.processInput(null);

      expect(response.message).toContain("listen");
      expect(response.metadata.type).toBe("general");
    });

    test("should handle very long input", async () => {
      const longInput = "I feel sad ".repeat(1000);
      const response = await bot.processInput(longInput);

      expect(response).toBeDefined();
      expect(response.message).toBeDefined();
    });
  });

  describe("Response Quality", () => {
    test("should provide empathetic responses", async () => {
      const response = await bot.processInput(
        "My dog just died and I am heartbroken"
      );

      expect(response.message.toLowerCase()).toMatch(
        /sorry|hear|difficult|pain/
      );
      expect(response.metadata.emotion).toBe("sadness");
    });

    test("should ask follow-up questions", async () => {
      const response = await bot.processInput("I feel terrible");

      expect(response.message).toMatch(/\?/); // Should contain a question
      expect(response.message.toLowerCase()).toMatch(
        /tell me|share|more about|what/
      );
    });

    test("should validate feelings", async () => {
      const response = await bot.processInput("I feel like I am overreacting");

      expect(response.message.toLowerCase()).toMatch(
        /valid|okay|normal|understand/
      );
    });
  });

  describe("Context Awareness", () => {
    test("should include context in processing", async () => {
      const context = {
        platform: "discord",
        userId: "test123",
        timestamp: Date.now(),
      };

      const response = await bot.processInput("Hello", context);

      expect(response).toBeDefined();
      expect(response.metadata).toBeDefined();
    });

    test("should handle different emotional intensities", async () => {
      const mildResponse = await bot.processInput("I feel a bit sad");
      const intenseResponse = await bot.processInput(
        "I feel extremely devastated and hopeless"
      );

      // Intense emotions should get more supportive responses
      expect(intenseResponse.message.length).toBeGreaterThanOrEqual(
        mildResponse.message.length
      );
    });
  });
});

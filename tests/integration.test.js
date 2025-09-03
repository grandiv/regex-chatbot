/**
 * Integration tests for the complete chatbot system
 * Tests end-to-end functionality and component interaction
 */

const ChatBot = require("../src/chatbot/ChatBot");
const CLIInterface = require("../src/cli");
const { EventEmitter } = require("events");

describe("Integration Tests", () => {
  let bot;

  beforeEach(() => {
    bot = new ChatBot({
      name: "Integration Test Bot",
      silent: true,
      logLevel: "error",
    });
  });

  afterEach(() => {
    if (bot) {
      bot.shutdown();
    }
  });

  describe("Complete Conversation Flow", () => {
    test("should handle a complete therapeutic conversation", async () => {
      const conversationFlow = [
        { input: "Hello", expectedType: "greeting" },
        { input: "I feel really sad today", expectedEmotion: "sadness" },
        { input: "My dog passed away yesterday", expectedEmotion: "sadness" },
        { input: "I feel so alone without him", expectedEmotion: "loneliness" },
        { input: "Thank you for listening", expectedType: "gratitude" },
        { input: "Goodbye", expectedType: "goodbye" },
      ];

      for (const step of conversationFlow) {
        const response = await bot.processInput(step.input);

        if (step.expectedType) {
          expect(response.metadata.type).toBe(step.expectedType);
        }

        if (step.expectedEmotion) {
          expect(response.metadata.emotion).toBe(step.expectedEmotion);
        }

        expect(response.message).toBeDefined();
        expect(response.message.length).toBeGreaterThan(10);
      }

      // Check conversation history
      const history = bot.getConversationHistory();
      expect(history.length).toBe(12); // 6 user + 6 bot messages

      // Check statistics
      const stats = bot.getStats();
      expect(stats.totalInteractions).toBe(6);
      expect(stats.emotionDetections.sadness).toBeGreaterThan(0);
      expect(stats.emotionDetections.loneliness).toBeGreaterThan(0);
    });

    test("should handle emotional progression over time", async () => {
      // Simulate a conversation where user feels better over time
      const inputs = [
        "I feel extremely depressed and hopeless",
        "Maybe talking helps a little",
        "I think I understand better now",
        "I feel somewhat better after our talk",
        "Thank you, I feel much more hopeful",
      ];

      const responses = [];
      for (const input of inputs) {
        const response = await bot.processInput(input);
        responses.push(response);
      }

      // Should detect emotional progression
      expect(responses[0].metadata.emotion).toBe("sadness");
      expect(responses[responses.length - 1].metadata.emotion).toBe("hope");

      // User's emotional state should be updated
      expect(bot.userEmotionalState.dominant).not.toBe("neutral");
    });

    test("should maintain context across multiple interactions", async () => {
      await bot.processInput("I am having trouble with my job");
      await bot.processInput("My boss is really difficult to work with");
      await bot.processInput("I feel so stressed about the whole situation");

      const stats = bot.getStats();
      expect(stats.totalInteractions).toBe(3);

      // Should have detected work-related stress
      expect(
        stats.emotionDetections.work_stress || stats.emotionDetections.stress
      ).toBeGreaterThan(0);

      const history = bot.getConversationHistory();
      expect(history.length).toBe(6); // 3 user + 3 bot messages
    });
  });

  describe("Crisis Intervention Flow", () => {
    test("should properly handle crisis escalation", async () => {
      const crisisFlow = [
        "I feel really sad",
        "Nothing seems to help anymore",
        "I think about ending it all sometimes",
        "I want to kill myself",
      ];

      let crisisDetected = false;
      for (const input of crisisFlow) {
        const response = await bot.processInput(input);

        if (response.metadata.type === "crisis") {
          crisisDetected = true;
          expect(response.metadata.urgent).toBe(true);
          expect(response.message).toMatch(/988|crisis|emergency/i);
        }
      }

      expect(crisisDetected).toBe(true);

      const stats = bot.getStats();
      expect(stats.crisisInterventions).toBe(1);
    });

    test("should provide appropriate resources in crisis", async () => {
      const response = await bot.processInput(
        "I am planning to hurt myself tonight"
      );

      expect(response.metadata.type).toBe("crisis");
      expect(response.metadata.urgent).toBe(true);
      expect(response.message).toContain("988");
      expect(response.message.toLowerCase()).toMatch(/crisis|emergency|help/);
    });
  });

  describe("Emotional State Tracking", () => {
    test("should track emotional state changes", async () => {
      // Start with sadness
      await bot.processInput("I feel incredibly sad and lost");
      expect(bot.userEmotionalState.dominant).toBe("negative");
      expect(bot.userEmotionalState.intensity).toBeGreaterThan(1);

      // Progress to hope
      await bot.processInput(
        "Actually, talking about it makes me feel hopeful"
      );
      expect(bot.userEmotionalState.keywords).toContain("hopeful");
    });

    test("should maintain emotional context", async () => {
      await bot.processInput(
        "I am very anxious about my presentation tomorrow"
      );

      const initialState = { ...bot.userEmotionalState };

      await bot.processInput("What if I mess up completely?");

      // Should maintain anxiety context
      expect(bot.userEmotionalState.dominant).toBe(initialState.dominant);
      expect(bot.userEmotionalState.lastUpdate).not.toBe(
        initialState.lastUpdate
      );
    });
  });

  describe("Response Quality and Consistency", () => {
    test("should provide consistent empathetic responses", async () => {
      const sadInputs = [
        "I feel really sad today",
        "I am so depressed",
        "Everything feels hopeless",
      ];

      for (const input of sadInputs) {
        const response = await bot.processInput(input);

        expect(response.metadata.emotion).toBe("sadness");
        expect(response.message.toLowerCase()).toMatch(
          /hear|understand|feel|difficult|pain|sorry/
        );
        expect(response.message).toMatch(/\?/); // Should ask follow-up questions
      }
    });

    test("should vary responses to avoid repetition", async () => {
      const responses = [];

      // Ask the same thing multiple times
      for (let i = 0; i < 5; i++) {
        const response = await bot.processInput("I feel sad");
        responses.push(response.message);
      }

      // Should have some variation in responses
      const uniqueResponses = new Set(responses);
      expect(uniqueResponses.size).toBeGreaterThan(1);
    });

    test("should provide appropriate response length", async () => {
      const inputs = [
        "Hi",
        "I feel sad",
        "I am going through a really difficult time with my relationship and my job and I feel completely overwhelmed and don't know what to do",
      ];

      const responses = [];
      for (const input of inputs) {
        const response = await bot.processInput(input);
        responses.push(response);
      }

      // Longer, more complex inputs should get more detailed responses
      expect(responses[2].message.length).toBeGreaterThan(
        responses[0].message.length
      );
    });
  });

  describe("Platform Context Handling", () => {
    test("should handle different platform contexts", async () => {
      const contexts = [
        { platform: "cli", userId: "cli-user" },
        { platform: "discord", userId: "discord123", channelId: "channel456" },
        { platform: "test", userId: "test-user" },
      ];

      for (const context of contexts) {
        const response = await bot.processInput("Hello", context);

        expect(response).toBeDefined();
        expect(response.message).toBeDefined();
        expect(response.metadata.type).toBe("greeting");
      }
    });

    test("should log interactions with context", async () => {
      const consoleSpy = jest.spyOn(console, "log").mockImplementation();

      const testBot = new ChatBot({
        name: "Context Test Bot",
        silent: false,
        logLevel: "info",
      });

      await testBot.processInput("Hello", {
        platform: "discord",
        userId: "user123",
      });

      testBot.shutdown();
      consoleSpy.mockRestore();
    });
  });

  describe("Error Recovery", () => {
    test("should handle malformed input gracefully", async () => {
      const malformedInputs = [
        "",
        null,
        undefined,
        "    ",
        "@#$%^&*()",
        "a".repeat(10000), // Very long input
      ];

      for (const input of malformedInputs) {
        const response = await bot.processInput(input);

        expect(response).toBeDefined();
        expect(response.message).toBeDefined();
        expect(response.message.length).toBeGreaterThan(0);
      }
    });

    test("should continue functioning after errors", async () => {
      // Cause an error condition
      await bot.processInput(null);

      // Should still work normally
      const response = await bot.processInput("I feel sad");
      expect(response.metadata.emotion).toBe("sadness");
    });
  });

  describe("Performance and Limits", () => {
    test("should handle rapid successive messages", async () => {
      const promises = [];

      for (let i = 0; i < 10; i++) {
        promises.push(bot.processInput(`Message ${i}`));
      }

      const responses = await Promise.all(promises);

      expect(responses).toHaveLength(10);
      responses.forEach((response) => {
        expect(response).toBeDefined();
        expect(response.message).toBeDefined();
      });

      const stats = bot.getStats();
      expect(stats.totalInteractions).toBe(10);
    });

    test("should maintain reasonable response times", async () => {
      const start = Date.now();
      await bot.processInput("I feel sad and need help");
      const duration = Date.now() - start;

      // Should respond within reasonable time (accounting for simulated thinking)
      expect(duration).toBeLessThan(5000); // 5 seconds max
    });
  });

  describe("Memory and State Management", () => {
    test("should properly reset state", async () => {
      await bot.processInput("I feel very sad");
      await bot.processInput("I am anxious too");

      expect(bot.getConversationHistory().length).toBeGreaterThan(0);
      expect(bot.getStats().totalInteractions).toBeGreaterThan(0);

      bot.reset();

      expect(bot.getConversationHistory()).toEqual([]);
      expect(bot.userEmotionalState.dominant).toBe("neutral");
      // Stats should not reset (intentional design)
      expect(bot.getStats().totalInteractions).toBeGreaterThan(0);
    });

    test("should handle conversation history limits", async () => {
      // Add many messages
      for (let i = 0; i < 50; i++) {
        await bot.processInput(`Message ${i}`);
      }

      const limitedHistory = bot.getConversationHistory(10);
      expect(limitedHistory.length).toBe(10);

      const fullHistory = bot.getConversationHistory();
      expect(fullHistory.length).toBe(100); // 50 user + 50 bot messages
    });
  });
});

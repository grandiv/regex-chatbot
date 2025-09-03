/**
 * Unit tests for utility functions
 * Tests pronoun reflection, text processing, and helper functions
 */

const {
  reflectPronouns,
  extractEmotionalKeywords,
  cleanInput,
  capitalize,
  randomChoice,
  fillTemplate,
  analyzeEmotion,
  containsCrisisIndicators,
  formatTimestamp,
  truncateText,
} = require("../src/chatbot/utils");

describe("Utility Functions", () => {
  describe("reflectPronouns", () => {
    test("should reflect first person to second person pronouns", () => {
      const testCases = [
        { input: "I am sad", expected: "you are sad" },
        { input: "I feel terrible", expected: "you feel terrible" },
        { input: "My life is difficult", expected: "your life is difficult" },
        { input: "I can't handle this", expected: "you cannot handle this" },
        {
          input: "I don't know what to do",
          expected: "you do not know what to do",
        },
        { input: "I was feeling better", expected: "you were feeling better" },
        { input: "I will try harder", expected: "you will try harder" },
        {
          input: "I have been struggling",
          expected: "you have been struggling",
        },
      ];

      testCases.forEach(({ input, expected }) => {
        const result = reflectPronouns(input);
        expect(result).toBe(expected);
      });
    });

    test("should reflect second person to first person pronouns", () => {
      const testCases = [
        { input: "you are sad", expected: "I am sad" },
        { input: "your life is difficult", expected: "my life is difficult" },
        { input: "you can't handle this", expected: "I cannot handle this" },
        { input: "you were feeling better", expected: "I was feeling better" },
      ];

      testCases.forEach(({ input, expected }) => {
        const result = reflectPronouns(input);
        expect(result).toBe(expected);
      });
    });

    test("should handle contractions correctly", () => {
      const testCases = [
        { input: "I'm sad", expected: "you are sad" },
        { input: "I'll try", expected: "you will try" },
        { input: "I've been tired", expected: "you have been tired" },
        { input: "I'd like help", expected: "you had like help" },
        { input: "I can't do it", expected: "you cannot do it" },
        { input: "I won't give up", expected: "you would not give up" },
      ];

      testCases.forEach(({ input, expected }) => {
        const result = reflectPronouns(input);
        expect(result).toBe(expected);
      });
    });

    test("should preserve word boundaries", () => {
      const result = reflectPronouns("I like ice cream");
      expect(result).toBe("you like ice cream"); // Should not affect "ice"
    });

    test("should handle empty or null input", () => {
      expect(reflectPronouns("")).toBe("");
      expect(reflectPronouns(null)).toBe(""); // Should handle gracefully
    });
  });

  describe("extractEmotionalKeywords", () => {
    test("should extract emotional words from text", () => {
      const testCases = [
        { input: "I feel sad and lonely", expected: ["sad", "lonely"] },
        { input: "I am happy and excited", expected: ["happy", "excited"] },
        {
          input: "feeling anxious and worried",
          expected: ["anxious", "worried"],
        },
        {
          input: "I am frustrated and angry",
          expected: ["frustrated", "angry"],
        },
      ];

      testCases.forEach(({ input, expected }) => {
        const result = extractEmotionalKeywords(input);
        expected.forEach((word) => {
          expect(result).toContain(word);
        });
      });
    });

    test("should handle text with no emotional keywords", () => {
      const result = extractEmotionalKeywords("The weather is nice today");
      expect(result).toEqual([]);
    });

    test("should be case insensitive", () => {
      const result = extractEmotionalKeywords("I feel HAPPY and EXCITED");
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe("cleanInput", () => {
    test("should remove extra whitespace", () => {
      const input = "  I   feel    sad   ";
      const result = cleanInput(input);
      expect(result).toBe("i feel sad");
    });

    test("should convert to lowercase", () => {
      const input = "I FEEL SAD";
      const result = cleanInput(input);
      expect(result).toBe("i feel sad");
    });

    test("should remove special characters", () => {
      const input = "I feel @#$% sad!!!";
      const result = cleanInput(input);
      expect(result).toBe("i feel sad!");
    });

    test("should handle empty input", () => {
      expect(cleanInput("")).toBe("");
      expect(cleanInput(null)).toBe("");
      expect(cleanInput(undefined)).toBe("");
    });

    test("should preserve basic punctuation", () => {
      const input = "I feel sad, don't I?";
      const result = cleanInput(input);
      expect(result).toBe("i feel sad, don't i?");
    });
  });

  describe("capitalize", () => {
    test("should capitalize first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
      expect(capitalize("i am sad")).toBe("I am sad");
    });

    test("should handle empty string", () => {
      expect(capitalize("")).toBe("");
      expect(capitalize(null)).toBe("");
    });

    test("should not affect already capitalized text", () => {
      expect(capitalize("Hello")).toBe("Hello");
    });
  });

  describe("randomChoice", () => {
    test("should return item from array", () => {
      const array = ["a", "b", "c"];
      const result = randomChoice(array);
      expect(array).toContain(result);
    });

    test("should handle single item array", () => {
      const array = ["only"];
      const result = randomChoice(array);
      expect(result).toBe("only");
    });

    test("should handle empty array", () => {
      const result = randomChoice([]);
      expect(result).toBeNull();
    });

    test("should handle null input", () => {
      const result = randomChoice(null);
      expect(result).toBeNull();
    });
  });

  describe("fillTemplate", () => {
    test("should replace placeholders with values", () => {
      const template = "I hear that you feel {emotion}. Tell me about {topic}.";
      const variables = { emotion: "sad", topic: "work" };
      const result = fillTemplate(template, variables);

      expect(result).toBe("I hear that you feel sad. Tell me about work.");
    });

    test("should handle missing variables", () => {
      const template = "You feel {emotion} about {missing}.";
      const variables = { emotion: "sad" };
      const result = fillTemplate(template, variables);

      expect(result).toBe("You feel sad about {missing}.");
    });

    test("should handle no variables", () => {
      const template = "Hello there!";
      const result = fillTemplate(template);

      expect(result).toBe("Hello there!");
    });

    test("should handle multiple occurrences of same placeholder", () => {
      const template = "{name} feels {emotion}. {name} wants help.";
      const variables = { name: "John", emotion: "sad" };
      const result = fillTemplate(template, variables);

      expect(result).toBe("John feels sad. John wants help.");
    });
  });

  describe("analyzeEmotion", () => {
    test("should detect negative sentiment", () => {
      const result = analyzeEmotion("I feel very sad and depressed");

      expect(result.sentiment).toBe("negative");
      expect(result.emotions).toContain("sad");
      expect(result.hasIntensifier).toBe(true);
      expect(result.intensity).toBeGreaterThan(1);
    });

    test("should detect positive sentiment", () => {
      const result = analyzeEmotion("I feel really happy and excited");

      expect(result.sentiment).toBe("positive");
      expect(result.emotions).toContain("happy");
      expect(result.hasIntensifier).toBe(true);
      expect(result.intensity).toBeGreaterThan(1);
    });

    test("should detect neutral sentiment", () => {
      const result = analyzeEmotion("The weather is nice today");

      expect(result.sentiment).toBe("neutral");
      expect(result.emotions).toEqual([]);
      expect(result.hasIntensifier).toBe(false);
      expect(result.intensity).toBe(1);
    });

    test("should detect intensifiers", () => {
      const testCases = [
        "I feel very sad",
        "I am extremely happy",
        "I am so worried",
        "I feel really anxious",
        "I am incredibly frustrated",
      ];

      testCases.forEach((text) => {
        const result = analyzeEmotion(text);
        expect(result.hasIntensifier).toBe(true);
        expect(result.intensity).toBeGreaterThan(1);
      });
    });
  });

  describe("containsCrisisIndicators", () => {
    test("should detect crisis language", () => {
      const crisisTexts = [
        "I want to kill myself",
        "suicide seems like the answer",
        "I want to hurt myself",
        "I don't want to live anymore",
        "cutting myself helps",
        "end it all",
      ];

      crisisTexts.forEach((text) => {
        const result = containsCrisisIndicators(text);
        expect(result).toBe(true);
      });
    });

    test("should not false positive on regular sad content", () => {
      const regularTexts = [
        "I feel sad",
        "Life is difficult",
        "I am struggling",
        "Things are hard",
        "I feel hopeless",
      ];

      regularTexts.forEach((text) => {
        const result = containsCrisisIndicators(text);
        expect(result).toBe(false);
      });
    });

    test("should be case insensitive", () => {
      const result = containsCrisisIndicators("I WANT TO KILL MYSELF");
      expect(result).toBe(true);
    });
  });

  describe("formatTimestamp", () => {
    test("should format date correctly", () => {
      const date = new Date("2023-12-25T15:30:45.123Z");
      const result = formatTimestamp(date);

      expect(result).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
      expect(result).toBe("2023-12-25 15:30:45");
    });

    test("should use current date if none provided", () => {
      const result = formatTimestamp();

      expect(result).toMatch(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/);
    });
  });

  describe("truncateText", () => {
    test("should truncate long text", () => {
      const longText = "This is a very long text ".repeat(100);
      const result = truncateText(longText, 100);

      expect(result.length).toBeLessThanOrEqual(104); // 100 + "..."
      expect(result).toEndWith("...");
    });

    test("should preserve short text", () => {
      const shortText = "This is short";
      const result = truncateText(shortText, 100);

      expect(result).toBe(shortText);
    });

    test("should truncate at word boundaries when possible", () => {
      const text = "This is a test of word boundary truncation functionality";
      const result = truncateText(text, 20);

      expect(result).toEndWith("...");
      expect(result.length).toBeLessThanOrEqual(23); // 20 + "..."

      // Should not end with a partial word (unless the word boundary is too far)
      const withoutEllipsis = result.replace("...", "");
      expect(withoutEllipsis).toMatch(/\s$/); // Should end with space or complete word
    });

    test("should use default max length", () => {
      const longText = "x".repeat(3000);
      const result = truncateText(longText);

      expect(result.length).toBeLessThanOrEqual(2003); // 2000 + "..."
    });
  });
});

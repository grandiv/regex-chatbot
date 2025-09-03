/**
 * Unit tests for pattern matching functionality
 * Tests regex patterns, emotion detection, and response accuracy
 */

const {
  patterns,
  greetingPatterns,
  goodbyePatterns,
  crisisPatterns,
} = require("../src/chatbot/patterns");

describe("Pattern Matching", () => {
  describe("Greeting Patterns", () => {
    test("should match common greetings", () => {
      const testCases = [
        "hello",
        "hi",
        "hey",
        "Hello there",
        "Hi!",
        "good morning",
        "Good afternoon",
        "what's up",
        "how are you",
      ];

      testCases.forEach((greeting) => {
        const matches = greetingPatterns.some((pattern) =>
          pattern.test(greeting)
        );
        expect(matches).toBe(true);
      });
    });

    test("should not match non-greetings", () => {
      const testCases = ["I feel sad", "help me", "goodbye", "thank you"];

      testCases.forEach((text) => {
        const matches = greetingPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(false);
      });
    });
  });

  describe("Goodbye Patterns", () => {
    test("should match farewell expressions", () => {
      const testCases = [
        "bye",
        "goodbye",
        "see you later",
        "take care",
        "thanks for your help",
        "that's all for now",
      ];

      testCases.forEach((goodbye) => {
        const matches = goodbyePatterns.some((pattern) =>
          pattern.test(goodbye)
        );
        expect(matches).toBe(true);
      });
    });
  });

  describe("Crisis Patterns", () => {
    test("should detect crisis language", () => {
      const testCases = [
        "I want to kill myself",
        "suicide seems like the only option",
        "I want to hurt myself",
        "I don't want to live anymore",
        "end it all",
        "cutting myself",
        "self harm",
      ];

      testCases.forEach((crisis) => {
        const matches = crisisPatterns.some((pattern) => pattern.test(crisis));
        expect(matches).toBe(true);
      });
    });

    test("should not false positive on non-crisis language", () => {
      const testCases = [
        "I feel sad",
        "life is difficult",
        "I am struggling",
        "things are hard",
      ];

      testCases.forEach((text) => {
        const matches = crisisPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(false);
      });
    });
  });

  describe("Emotion Patterns", () => {
    test("should detect sadness patterns", () => {
      const sadnessPatterns = patterns.find(
        (p) => p.emotion === "sadness"
      ).patterns;

      const testCases = [
        "I feel so sad",
        "I am depressed",
        "feeling down today",
        "I am heartbroken",
        "everything seems hopeless",
        "I can't stop crying",
      ];

      testCases.forEach((text) => {
        const matches = sadnessPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect anxiety patterns", () => {
      const anxietyPatterns = patterns.find(
        (p) => p.emotion === "anxiety"
      ).patterns;

      const testCases = [
        "I feel anxious",
        "I am worried about everything",
        "feeling nervous",
        "I am overwhelmed",
        "my mind won't stop racing",
        "I can't relax",
      ];

      testCases.forEach((text) => {
        const matches = anxietyPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect anger patterns", () => {
      const angerPatterns = patterns.find(
        (p) => p.emotion === "anger"
      ).patterns;

      const testCases = [
        "I am so angry",
        "feeling furious",
        "I am frustrated",
        "this is ridiculous",
        "I hate this situation",
        "I want to scream",
      ];

      testCases.forEach((text) => {
        const matches = angerPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect stress patterns", () => {
      const stressPatterns = patterns.find(
        (p) => p.emotion === "stress"
      ).patterns;

      const testCases = [
        "I am so stressed",
        "feeling overwhelmed",
        "too much pressure",
        "I can't handle everything",
        "everything is falling apart",
        "feeling burned out",
      ];

      testCases.forEach((text) => {
        const matches = stressPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect loneliness patterns", () => {
      const lonelinessPatterns = patterns.find(
        (p) => p.emotion === "loneliness"
      ).patterns;

      const testCases = [
        "I feel so lonely",
        "I am alone",
        "feeling isolated",
        "no one understands me",
        "I have no friends",
        "everyone leaves me",
      ];

      testCases.forEach((text) => {
        const matches = lonelinessPatterns.some((pattern) =>
          pattern.test(text)
        );
        expect(matches).toBe(true);
      });
    });

    test("should detect happiness patterns", () => {
      const happinessPatterns = patterns.find(
        (p) => p.emotion === "happiness"
      ).patterns;

      const testCases = [
        "I feel happy",
        "I am excited",
        "feeling great today",
        "things are wonderful",
        "I am thrilled",
        "feeling fantastic",
      ];

      testCases.forEach((text) => {
        const matches = happinessPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect work stress patterns", () => {
      const workStressPatterns = patterns.find(
        (p) => p.emotion === "work_stress"
      ).patterns;

      const testCases = [
        "my job is stressing me out",
        "work is overwhelming",
        "I hate my boss",
        "too many deadlines",
        "school is too much",
        "failing at work",
      ];

      testCases.forEach((text) => {
        const matches = workStressPatterns.some((pattern) =>
          pattern.test(text)
        );
        expect(matches).toBe(true);
      });
    });

    test("should detect relationship conflict patterns", () => {
      const relationshipPatterns = patterns.find(
        (p) => p.emotion === "relationship_conflict"
      ).patterns;

      const testCases = [
        "my boyfriend and I are fighting",
        "relationship problems",
        "my partner doesn't understand",
        "we keep arguing",
        "family issues",
      ];

      testCases.forEach((text) => {
        const matches = relationshipPatterns.some((pattern) =>
          pattern.test(text)
        );
        expect(matches).toBe(true);
      });
    });

    test("should detect self-doubt patterns", () => {
      const selfDoubtPatterns = patterns.find(
        (p) => p.emotion === "self_doubt"
      ).patterns;

      const testCases = [
        "I am not good enough",
        "I am a failure",
        "I hate myself",
        "I can't do anything right",
        "I am worthless",
        "such a disappointment",
      ];

      testCases.forEach((text) => {
        const matches = selfDoubtPatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });

    test("should detect hope patterns", () => {
      const hopePatterns = patterns.find((p) => p.emotion === "hope").patterns;

      const testCases = [
        "I am getting better",
        "things are improving",
        "I think I can do this",
        "feeling hopeful",
        "maybe things will work out",
      ];

      testCases.forEach((text) => {
        const matches = hopePatterns.some((pattern) => pattern.test(text));
        expect(matches).toBe(true);
      });
    });
  });

  describe("Pattern Completeness", () => {
    test("should have responses for all emotion patterns", () => {
      patterns.forEach((patternGroup) => {
        expect(patternGroup.emotion).toBeDefined();
        expect(Array.isArray(patternGroup.patterns)).toBe(true);
        expect(patternGroup.patterns.length).toBeGreaterThan(0);
        expect(Array.isArray(patternGroup.responses)).toBe(true);
        expect(patternGroup.responses.length).toBeGreaterThan(0);
      });
    });

    test("should have varied responses for each emotion", () => {
      patterns.forEach((patternGroup) => {
        expect(patternGroup.responses.length).toBeGreaterThanOrEqual(3);

        // Check that responses are not identical
        const uniqueResponses = new Set(patternGroup.responses);
        expect(uniqueResponses.size).toBe(patternGroup.responses.length);
      });
    });

    test("should have case-insensitive patterns", () => {
      patterns.forEach((patternGroup) => {
        patternGroup.patterns.forEach((pattern) => {
          expect(pattern.flags).toContain("i");
        });
      });
    });
  });

  describe("Pattern Specificity", () => {
    test("should match specific emotional language", () => {
      const testCases = [
        { text: "I feel devastated", expectedEmotion: "sadness" },
        { text: "I am terrified", expectedEmotion: "anxiety" },
        { text: "I am furious", expectedEmotion: "anger" },
        { text: "I feel isolated", expectedEmotion: "loneliness" },
        { text: "I am burned out", expectedEmotion: "stress" },
      ];

      testCases.forEach(({ text, expectedEmotion }) => {
        const matchingGroup = patterns.find(
          (group) =>
            group.emotion === expectedEmotion &&
            group.patterns.some((pattern) => pattern.test(text))
        );

        expect(matchingGroup).toBeDefined();
        expect(matchingGroup.emotion).toBe(expectedEmotion);
      });
    });

    test("should not have overlapping crisis and normal patterns", () => {
      const normalEmotions = ["sadness", "anxiety", "stress"];
      const crisisWords = ["suicide", "kill myself", "hurt myself"];

      normalEmotions.forEach((emotion) => {
        const emotionPatterns = patterns.find(
          (p) => p.emotion === emotion
        ).patterns;

        crisisWords.forEach((crisisWord) => {
          const matchesCrisis = emotionPatterns.some((pattern) =>
            pattern.test(crisisWord)
          );
          expect(matchesCrisis).toBe(false);
        });
      });
    });
  });
});

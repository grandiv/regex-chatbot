/**
 * Main ChatBot class
 * Implements rule-based pattern matching with pronoun reflection
 * for mental health support conversations
 */

const winston = require("winston");
const {
  patterns,
  greetingPatterns,
  greetingResponses,
  goodbyePatterns,
  goodbyeResponses,
  thankYouPatterns,
  thankYouResponses,
  crisisPatterns,
  crisisResponses,
} = require("./patterns");

const {
  reflectPronouns,
  extractEmotionalKeywords,
  cleanInput,
  capitalize,
  randomChoice,
  fillTemplate,
  analyzeEmotion,
  simulateThinking,
  containsCrisisIndicators,
  formatTimestamp,
  truncateText,
} = require("./utils");

class ChatBot {
  constructor(options = {}) {
    this.name = options.name || "MentalHealthBot";
    this.conversationHistory = [];
    this.userEmotionalState = {
      dominant: "neutral",
      intensity: 1,
      keywords: [],
      lastUpdate: new Date(),
    };

    // Initialize logger
    this.logger = winston.createLogger({
      level: options.logLevel || "info",
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      ),
      transports: [
        new winston.transports.File({
          filename: "logs/error.log",
          level: "error",
        }),
        new winston.transports.File({ filename: "logs/conversation.log" }),
        new winston.transports.Console({
          format: winston.format.simple(),
          silent: options.silent || false,
        }),
      ],
    });

    this.stats = {
      totalInteractions: 0,
      emotionDetections: {},
      crisisInterventions: 0,
      sessionStart: new Date(),
    };

    this.logger.info("ChatBot initialized", { name: this.name });
  }

  /**
   * Main method to process user input and generate response
   * @param {string} userInput - The user's message
   * @param {Object} context - Additional context (platform, user info, etc.)
   * @returns {Promise<Object>} - Response object with message and metadata
   */
  async processInput(userInput, context = {}) {
    try {
      this.stats.totalInteractions++;

      // Clean and validate input
      const cleanedInput = cleanInput(userInput);
      if (!cleanedInput) {
        return this.createResponse(
          "I'm here to listen. What would you like to share?"
        );
      }

      // Log the interaction
      this.logger.info("User input received", {
        input: truncateText(userInput, 500),
        platform: context.platform || "cli",
        userId: context.userId || "anonymous",
        timestamp: formatTimestamp(),
      });

      // Add to conversation history
      this.conversationHistory.push({
        type: "user",
        message: userInput,
        timestamp: new Date(),
        cleaned: cleanedInput,
      });

      // Check for crisis indicators first
      if (containsCrisisIndicators(cleanedInput)) {
        this.stats.crisisInterventions++;
        this.logger.warn("Crisis indicators detected", {
          input: truncateText(userInput, 200),
          userId: context.userId || "anonymous",
        });

        const crisisResponse = randomChoice(crisisResponses);
        return this.createResponse(crisisResponse, {
          type: "crisis",
          urgent: true,
          emotion: "crisis",
        });
      }

      // Check for greetings
      if (this.matchesPatterns(cleanedInput, greetingPatterns)) {
        const response = randomChoice(greetingResponses);
        return this.createResponse(response, { type: "greeting" });
      }

      // Check for goodbyes
      if (this.matchesPatterns(cleanedInput, goodbyePatterns)) {
        const response = randomChoice(goodbyeResponses);
        return this.createResponse(response, { type: "goodbye" });
      }

      // Check for thank you messages
      if (this.matchesPatterns(cleanedInput, thankYouPatterns)) {
        const response = randomChoice(thankYouResponses);
        return this.createResponse(response, { type: "gratitude" });
      }

      // Analyze emotional content
      const emotionAnalysis = analyzeEmotion(cleanedInput);
      this.updateEmotionalState(emotionAnalysis);

      // Find matching pattern and generate response
      const matchResult = this.findBestMatch(cleanedInput);

      if (matchResult) {
        const response = await this.generateContextualResponse(
          matchResult,
          userInput,
          emotionAnalysis
        );
        return response;
      }

      // Default empathetic response if no pattern matches
      return this.generateDefaultResponse(userInput, emotionAnalysis);
    } catch (error) {
      this.logger.error("Error processing input", {
        error: error.message,
        input: userInput,
        stack: error.stack,
      });

      return this.createResponse(
        "I'm having trouble processing that right now, but I'm still here to listen. Can you try rephrasing what you'd like to share?",
        { type: "error" }
      );
    }
  }

  /**
   * Finds the best matching pattern for user input
   * @param {string} input - Cleaned user input
   * @returns {Object|null} - Best match result or null
   */
  findBestMatch(input) {
    let bestMatch = null;
    let highestScore = 0;

    for (const patternGroup of patterns) {
      for (const pattern of patternGroup.patterns) {
        const match = input.match(pattern);
        if (match) {
          // Score based on match length and specificity
          const score = match[0].length + (match.index === 0 ? 5 : 0);

          if (score > highestScore) {
            highestScore = score;
            bestMatch = {
              emotion: patternGroup.emotion,
              responses: patternGroup.responses,
              matchedText: match[0],
              pattern: pattern,
            };
          }
        }
      }
    }

    return bestMatch;
  }

  /**
   * Generates a contextual response based on pattern match
   * @param {Object} matchResult - Pattern match result
   * @param {string} originalInput - Original user input
   * @param {Object} emotionAnalysis - Emotion analysis results
   * @returns {Promise<Object>} - Response object
   */
  async generateContextualResponse(
    matchResult,
    originalInput,
    emotionAnalysis
  ) {
    // Select appropriate response template
    let responseTemplate = randomChoice(matchResult.responses);

    // Apply pronoun reflection to part of user input
    const reflectedInput = reflectPronouns(originalInput);

    // Extract emotional keywords
    const emotionalKeywords = extractEmotionalKeywords(originalInput);

    // Fill template variables
    const variables = {
      emotion: matchResult.emotion,
      reflected_input: reflectedInput,
      emotional_keywords: emotionalKeywords.join(", "),
    };

    let response = fillTemplate(responseTemplate, variables);

    // Add empathetic reflection if appropriate
    if (emotionAnalysis.hasIntensifier) {
      response = this.addEmpatheticReflection(response, emotionAnalysis);
    }

    // Update statistics
    if (!this.stats.emotionDetections[matchResult.emotion]) {
      this.stats.emotionDetections[matchResult.emotion] = 0;
    }
    this.stats.emotionDetections[matchResult.emotion]++;

    // Simulate thinking time for more natural interaction
    await simulateThinking(800, originalInput);

    return this.createResponse(capitalize(response), {
      type: "emotional_support",
      emotion: matchResult.emotion,
      confidence: emotionAnalysis.intensity,
      keywords: emotionalKeywords,
    });
  }

  /**
   * Generates a default empathetic response when no patterns match
   * @param {string} userInput - Original user input
   * @param {Object} emotionAnalysis - Emotion analysis results
   * @returns {Object} - Default response object
   */
  generateDefaultResponse(userInput, emotionAnalysis) {
    const defaultResponses = [
      "I hear what you're saying. Can you tell me more about how you're feeling?",
      "That sounds important to you. I'd like to understand better - can you share more?",
      "I'm listening. What's been on your mind about this?",
      "It sounds like there's something significant happening for you. Would you like to talk more about it?",
      "I can sense that this matters to you. What would help you feel heard right now?",
      "Thank you for sharing that with me. How has this been affecting you?",
      "I'm here to listen. What's been the most challenging part of this for you?",
    ];

    let response = randomChoice(defaultResponses);

    // Add reflection if we can identify emotional content
    if (emotionAnalysis.emotions.length > 0) {
      const emotionReflection = `It sounds like you're experiencing some ${emotionAnalysis.emotions[0]} feelings. `;
      response = emotionReflection + response;
    }

    return this.createResponse(response, {
      type: "general_support",
      sentiment: emotionAnalysis.sentiment,
      confidence: 0.5,
    });
  }

  /**
   * Adds empathetic reflection to responses
   * @param {string} response - Base response
   * @param {Object} emotionAnalysis - Emotion analysis
   * @returns {string} - Enhanced response
   */
  addEmpatheticReflection(response, emotionAnalysis) {
    const empathyPhrases = [
      "That sounds really difficult. ",
      "I can hear how much this means to you. ",
      "It takes courage to share something like this. ",
      "I'm honored that you're trusting me with this. ",
      "Your feelings are completely valid. ",
    ];

    if (
      emotionAnalysis.sentiment === "negative" &&
      emotionAnalysis.intensity > 2
    ) {
      return randomChoice(empathyPhrases) + response;
    }

    return response;
  }

  /**
   * Updates the user's emotional state tracking
   * @param {Object} emotionAnalysis - Current emotion analysis
   */
  updateEmotionalState(emotionAnalysis) {
    this.userEmotionalState = {
      dominant: emotionAnalysis.sentiment,
      intensity: emotionAnalysis.intensity,
      keywords: emotionAnalysis.emotions,
      lastUpdate: new Date(),
    };
  }

  /**
   * Checks if input matches any of the provided patterns
   * @param {string} input - Input to check
   * @param {Array} patterns - Array of regex patterns
   * @returns {boolean} - True if any pattern matches
   */
  matchesPatterns(input, patterns) {
    return patterns.some((pattern) => pattern.test(input));
  }

  /**
   * Creates a standardized response object
   * @param {string} message - Response message
   * @param {Object} metadata - Additional metadata
   * @returns {Object} - Standardized response object
   */
  createResponse(message, metadata = {}) {
    const response = {
      message: capitalize(message),
      timestamp: new Date(),
      metadata: {
        type: metadata.type || "general",
        emotion: metadata.emotion || null,
        confidence: metadata.confidence || 1,
        ...metadata,
      },
      bot: {
        name: this.name,
        version: "1.0.0",
      },
    };

    // Add to conversation history
    this.conversationHistory.push({
      type: "bot",
      ...response,
    });

    // Log the response
    this.logger.info("Bot response generated", {
      responseType: response.metadata.type,
      emotion: response.metadata.emotion,
      messageLength: message.length,
    });

    return response;
  }

  /**
   * Gets conversation statistics
   * @returns {Object} - Current statistics
   */
  getStats() {
    return {
      ...this.stats,
      sessionDuration: Date.now() - this.stats.sessionStart.getTime(),
      conversationLength: this.conversationHistory.length,
      currentEmotionalState: this.userEmotionalState,
    };
  }

  /**
   * Gets recent conversation history
   * @param {number} limit - Number of recent messages to return
   * @returns {Array} - Recent conversation history
   */
  getConversationHistory(limit = 10) {
    return this.conversationHistory.slice(-limit);
  }

  /**
   * Resets the conversation and state
   */
  reset() {
    this.conversationHistory = [];
    this.userEmotionalState = {
      dominant: "neutral",
      intensity: 1,
      keywords: [],
      lastUpdate: new Date(),
    };

    this.logger.info("Conversation reset");
  }

  /**
   * Gracefully shuts down the bot
   */
  shutdown() {
    this.logger.info("ChatBot shutting down", {
      finalStats: this.getStats(),
    });
  }
}

module.exports = ChatBot;

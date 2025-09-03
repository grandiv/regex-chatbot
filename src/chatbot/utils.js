/**
 * Utility functions for the chatbot
 * Includes pronoun reflection, text processing, and helper functions
 */

/**
 * Performs pronoun reflection - a key therapeutic technique
 * Converts first person pronouns to second person and vice versa
 * @param {string} text - The text to reflect
 * @returns {string} - The reflected text
 */
function reflectPronouns(text) {
  if (!text || typeof text !== "string") {
    return "";
  }

  const reflectionMap = {
    // First person to second person
    "i am": "you are",
    "i'm": "you are",
    "i was": "you were",
    "i will": "you will",
    "i'll": "you will",
    "i have": "you have",
    "i've": "you have",
    "i had": "you had",
    "i'd": "you had",
    "i can": "you can",
    "i cannot": "you cannot",
    "i can't": "you cannot",
    "i do": "you do",
    "i don't": "you do not",
    "i did": "you did",
    "i didn't": "you did not",
    "i would": "you would",
    "i wouldn't": "you would not",
    "i should": "you should",
    "i shouldn't": "you should not",
    "i could": "you could",
    "i couldn't": "you could not",
    my: "your",
    mine: "yours",
    myself: "yourself",
    me: "you",

    // Second person to first person (for when user uses "you")
    "you are": "I am",
    "you're": "I am",
    "you were": "I was",
    "you will": "I will",
    "you'll": "I will",
    "you have": "I have",
    "you've": "I have",
    "you had": "I had",
    "you'd": "I had",
    "you can": "I can",
    "you cannot": "I cannot",
    "you can't": "I cannot",
    "you do": "I do",
    "you don't": "I do not",
    "you did": "I did",
    "you didn't": "I did not",
    "you would": "I would",
    "you wouldn't": "I would not",
    "you should": "I should",
    "you shouldn't": "I should not",
    "you could": "I could",
    "you couldn't": "I could not",
    your: "my",
    yours: "mine",
    yourself: "myself",
  };

  let reflected = text.toLowerCase();

  // Apply reflections with word boundaries to avoid partial matches
  for (const [original, replacement] of Object.entries(reflectionMap)) {
    const regex = new RegExp(
      "\\b" + original.replace(/'/g, "'?") + "\\b",
      "gi"
    );
    reflected = reflected.replace(regex, replacement);
  }

  return reflected;
}

/**
 * Extracts key emotional words from user input
 * @param {string} text - The user's input
 * @returns {Array} - Array of detected emotional keywords
 */
function extractEmotionalKeywords(text) {
  const emotionalWords = [
    "sad",
    "happy",
    "angry",
    "frustrated",
    "anxious",
    "worried",
    "stressed",
    "depressed",
    "lonely",
    "excited",
    "nervous",
    "overwhelmed",
    "tired",
    "scared",
    "confused",
    "hurt",
    "disappointed",
    "hopeful",
    "grateful",
  ];

  const words = text.toLowerCase().split(/\s+/);
  return words.filter((word) =>
    emotionalWords.some(
      (emotional) => word.includes(emotional) || emotional.includes(word)
    )
  );
}

/**
 * Cleans and normalizes user input
 * @param {string} input - Raw user input
 * @returns {string} - Cleaned input
 */
function cleanInput(input) {
  if (!input || typeof input !== "string") {
    return "";
  }

  return input
    .trim()
    .replace(/\s+/g, " ") // Replace multiple spaces with single space
    .replace(/[^\w\s.,!?'"-]/g, "") // Remove special characters except basic punctuation
    .toLowerCase();
}

/**
 * Capitalizes the first letter of a string
 * @param {string} str - The string to capitalize
 * @returns {string} - Capitalized string
 */
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Randomly selects an item from an array
 * @param {Array} array - Array to select from
 * @returns {*} - Random item from array
 */
function randomChoice(array) {
  if (!Array.isArray(array) || array.length === 0) {
    return null;
  }
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Replaces placeholders in response templates
 * @param {string} template - Response template with placeholders
 * @param {Object} variables - Variables to replace placeholders
 * @returns {string} - Processed response
 */
function fillTemplate(template, variables = {}) {
  let result = template;

  for (const [key, value] of Object.entries(variables)) {
    const placeholder = `{${key}}`;
    result = result.replace(new RegExp(placeholder, "g"), value);
  }

  return result;
}

/**
 * Analyzes the sentiment/emotion intensity of text
 * @param {string} text - Text to analyze
 * @returns {Object} - Emotion analysis results
 */
function analyzeEmotion(text) {
  const intensifiers = [
    "very",
    "extremely",
    "really",
    "so",
    "incredibly",
    "absolutely",
  ];
  const negativeWords = [
    "sad",
    "angry",
    "frustrated",
    "anxious",
    "depressed",
    "worried",
    "scared",
    "hurt",
  ];
  const positiveWords = [
    "happy",
    "excited",
    "great",
    "wonderful",
    "amazing",
    "fantastic",
    "joyful",
  ];

  const words = text.toLowerCase().split(/\s+/);

  let intensity = 1;
  let sentiment = "neutral";
  let detectedEmotions = [];

  // Check for intensifiers
  words.forEach((word) => {
    if (intensifiers.includes(word)) {
      intensity += 0.5;
    }
  });

  // Detect emotions
  words.forEach((word) => {
    if (negativeWords.some((neg) => word.includes(neg))) {
      sentiment = "negative";
      detectedEmotions.push(word);
    } else if (positiveWords.some((pos) => word.includes(pos))) {
      sentiment = "positive";
      detectedEmotions.push(word);
    }
  });

  return {
    sentiment,
    intensity: Math.min(intensity, 3), // Cap at 3
    emotions: detectedEmotions,
    hasIntensifier: intensity > 1,
  };
}

/**
 * Creates a thoughtful pause in responses to simulate human-like interaction
 * @param {number} baseDelay - Base delay in milliseconds
 * @param {string} text - Text being processed (longer text = longer delay)
 * @returns {Promise} - Promise that resolves after the delay
 */
function simulateThinking(baseDelay = 1000, text = "") {
  const textLength = text.length;
  const additionalDelay = Math.min(textLength * 10, 2000); // Max 2 seconds additional
  const totalDelay = baseDelay + additionalDelay;

  return new Promise((resolve) => setTimeout(resolve, totalDelay));
}

/**
 * Validates if input contains crisis indicators
 * @param {string} text - User input to check
 * @returns {boolean} - True if crisis indicators found
 */
function containsCrisisIndicators(text) {
  const crisisWords = [
    "suicide",
    "kill myself",
    "hurt myself",
    "end it all",
    "don't want to live",
    "cutting",
    "self harm",
    "self-harm",
  ];

  const lowercaseText = text.toLowerCase();
  return crisisWords.some((word) => lowercaseText.includes(word));
}

/**
 * Formats a timestamp for logging
 * @param {Date} date - Date to format
 * @returns {string} - Formatted timestamp
 */
function formatTimestamp(date = new Date()) {
  return date.toISOString().replace("T", " ").substring(0, 19);
}

/**
 * Truncates text to a maximum length while preserving word boundaries
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
function truncateText(text, maxLength = 2000) {
  if (text.length <= maxLength) {
    return text;
  }

  const truncated = text.substring(0, maxLength);
  const lastSpaceIndex = truncated.lastIndexOf(" ");

  if (lastSpaceIndex > maxLength * 0.8) {
    return truncated.substring(0, lastSpaceIndex) + "...";
  }

  return truncated + "...";
}

module.exports = {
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
};

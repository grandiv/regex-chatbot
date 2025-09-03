module.exports = {
  testEnvironment: "node",
  roots: ["<rootDir>/src", "<rootDir>/tests"],
  testMatch: ["**/tests/**/*.test.js", "**/?(*.)+(spec|test).js"],
  collectCoverageFrom: [
    "src/**/*.js",
    "!src/index.js", // Exclude main entry point
    "!**/node_modules/**",
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text", "lcov", "html"],
  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],
  testTimeout: 10000, // 10 seconds for async operations
  verbose: true,
  collectCoverage: false, // Set to true to generate coverage reports
  bail: false, // Continue running tests even if some fail

  // Mock Discord.js for testing
  moduleNameMapping: {
    "^discord.js$": "<rootDir>/tests/__mocks__/discord.js.js",
  },
};

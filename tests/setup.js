/**
 * Test setup file
 * Configures global test settings and mocks
 */

// Suppress console output during tests unless specifically testing it
const originalConsole = { ...console };

beforeEach(() => {
  // Mock console methods to reduce noise in test output
  jest.spyOn(console, "log").mockImplementation(() => {});
  jest.spyOn(console, "info").mockImplementation(() => {});
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  // Restore console methods
  console.log.mockRestore?.();
  console.info.mockRestore?.();
  console.warn.mockRestore?.();
  console.error.mockRestore?.();
});

// Global test utilities
global.testUtils = {
  waitFor: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),

  createMockContext: (overrides = {}) => ({
    platform: "test",
    userId: "test-user",
    timestamp: Date.now(),
    ...overrides,
  }),

  expectEmotionalResponse: (response, emotion) => {
    expect(response).toBeDefined();
    expect(response.message).toBeDefined();
    expect(response.metadata).toBeDefined();
    if (emotion) {
      expect(response.metadata.emotion).toBe(emotion);
    }
    expect(response.metadata.type).toBeDefined();
  },
};

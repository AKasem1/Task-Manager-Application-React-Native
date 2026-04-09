// Mock for expo-font
const Font = {
  loadAsync: jest.fn(() => Promise.resolve(true)),
  isLoaded: jest.fn(() => true),
  isLoading: jest.fn(() => false),
};

module.exports = Font;
module.exports.default = Font;

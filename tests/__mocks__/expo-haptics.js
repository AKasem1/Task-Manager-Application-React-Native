// Mock the expo-haptics module
export const ImpactFeedbackStyle = {
  Light: 'LIGHT',
  Medium: 'MEDIUM',
  Heavy: 'HEAVY',
};

export const impactAsync = jest.fn(() => Promise.resolve());
export const notificationAsync = jest.fn(() => Promise.resolve());
export const selectionAsync = jest.fn(() => Promise.resolve());

// Mock the default export
export default {
  ImpactFeedbackStyle,
  impactAsync,
  notificationAsync,
  selectionAsync,
};

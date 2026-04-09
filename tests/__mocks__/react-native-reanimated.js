// Mock for react-native-reanimated
const React = require('react');
const { View } = require('react-native');

// Mock the default export
const Reanimated = {
  // Basic mocks for common Reanimated functions
  Value: (val) => ({
    _value: val,
    setValue: function(newVal) { this._value = newVal; },
    interpolate: jest.fn(),
    addListener: jest.fn(),
    removeListener: jest.fn(),
    removeAllListeners: jest.fn(),
  }),
  
  // Mock timing function
  timing: jest.fn(() => ({
    start: (callback) => callback && callback({ finished: true }),
  })),
  
  // Mock spring function
  spring: jest.fn(() => ({
    start: (callback) => callback && callback({ finished: true }),
  })),
  
  // Mock event function
  event: jest.fn(),
  
  // Mock createAnimatedComponent
  createAnimatedComponent: (Component) => {
    return (props) => <Component {...props} />;
  },
  
  // Mock other commonly used functions
  cond: jest.fn(),
  eq: jest.fn(),
  neq: jest.fn(),
  and: jest.fn(),
  or: jest.fn(),
  not: jest.fn(),
  greaterThan: jest.fn(),
  lessThan: jest.fn(),
  add: jest.fn(),
  sub: jest.fn(),
  multiply: jest.fn(),
  divide: jest.fn(),
  sin: jest.fn(),
  cos: jest.fn(),
  call: jest.fn(),
  debug: jest.fn(),
  set: jest.fn(),
  concat: jest.fn(),
  block: jest.fn(),
  Extrapolate: {
    EXTEND: 'extend',
    CLAMP: 'clamp',
    IDENTITY: 'identity',
  },
  Node: {
    Value: class Value {},
  },
  View,
  Text: View,
  Image: View,
  ScrollView: View,
};

// Add the default export
module.exports = {
  ...Reanimated,
  default: Reanimated,
};

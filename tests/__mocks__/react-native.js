// Minimal React Native mock for testing
'use strict';

// Simple component mocks
const View = 'View';
const Text = 'Text';
const TouchableOpacity = 'TouchableOpacity';
const TouchableWithoutFeedback = 'TouchableWithoutFeedback';
const TextInput = 'TextInput';

// Minimal StyleSheet mock
const StyleSheet = {
  create: styles => styles,
  flatten: styles => styles,
  absoluteFill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
};

// Simple mocks for common APIs
const PixelRatio = {
  get: () => 2,
  getFontScale: () => 1,
  getPixelSizeForLayoutSize: size => Math.round(size),
  roundToNearestPixel: size => Math.round(size),
};

const Dimensions = {
  get: () => ({ width: 375, height: 667, scale: 2, fontScale: 1 })
};

const Platform = {
  OS: 'ios',
  select: obj => obj.ios || obj.default,
};

const Animated = {
  View: 'Animated.View',
  Text: 'Animated.Text',
  sequence: jest.fn(() => ({ start: jest.fn() })),
  spring: jest.fn(() => ({ start: jest.fn() })),
  timing: jest.fn(() => ({ start: jest.fn() })),
  Value: jest.fn((initial) => ({
    interpolate: jest.fn(),
    setValue: jest.fn(),
    getValue: () => initial,
  })),
};

// Export all mocks
module.exports = {
  // Components
  View,
  Text,
  ScrollView: View,
  FlatList: View,
  SectionList: View,
  ActivityIndicator: View,
  Image: View,
  TextInput: 'TextInput',
  TouchableOpacity: 'TouchableOpacity',
  TouchableHighlight: 'TouchableHighlight',
  TouchableNativeFeedback: 'TouchableNativeFeedback',
  TouchableWithoutFeedback: 'TouchableWithoutFeedback',
  
  // APIs
  StyleSheet,
  PixelRatio,
  Dimensions,
  Platform,
  
  // Other mocks
  Alert: { alert: jest.fn() },
  StatusBar: { setBarStyle: jest.fn(), setBackgroundColor: jest.fn() },
  Keyboard: { dismiss: jest.fn() },
  LayoutAnimation: { 
    configureNext: jest.fn(),
    Presets: { easeInEaseOut: {}, linear: {}, spring: {} },
  },
  
  // Animated
  Animated: {
    View,
    Text,
    Value: () => ({ setValue: jest.fn(), interpolate: jest.fn() }),
    timing: () => ({ start: jest.fn(cb => cb && cb({ finished: true })) }),
    spring: () => ({ start: jest.fn(cb => cb && cb({ finished: true })) }),
    createAnimatedComponent: Component => Component,
  },
};

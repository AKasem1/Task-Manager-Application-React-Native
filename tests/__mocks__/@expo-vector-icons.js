// Simple mock for @expo/vector-icons
const React = require('react');
const { View } = require('react-native');

// Create a simple mock icon component
const MockIcon = ({ name, testID, ...props }) => (
  <View testID={testID || `icon-${name}`} {...props} />
);

// Add displayName for better debugging
MockIcon.displayName = 'MockIcon';
MockIcon.propTypes = {
  name: () => null,
  size: () => null,
  color: () => null,
  testID: () => null,
};

// Mock specific icon sets used in the app
const Ionicons = MockIcon;
const AntDesign = MockIcon;
const MaterialIcons = MockIcon;
const FontAwesome = MockIcon;

// Export all the necessary mocks
module.exports = {
  createIconSet: () => MockIcon,
  createIconSetFromFontello: () => MockIcon,
  createIconSetFromIcoMoon: () => MockIcon,
  createIconSetFromTypicons: () => MockIcon,
  createIconSetFromFontAwesome5: () => MockIcon,
  createIconSetFromFontAwesome5Brands: () => MockIcon,
  
  // Icon sets
  Ionicons,
  AntDesign,
  MaterialIcons,
  FontAwesome,
  
  // Default export
  default: MockIcon,
};

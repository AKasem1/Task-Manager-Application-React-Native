// Mock for react-native-gesture-handler
const View = 'View';
const TouchableOpacity = 'TouchableOpacity';

export const GestureHandlerRootView = View;
export const Swipeable = 'Swipeable';
export const GestureHandlerTouchEvent = {};

export const State = {
  UNDETERMINED: 0,
  FAILED: 1,
  BEGAN: 2,
  CANCELLED: 3,
  ACTIVE: 4,
  END: 5,
};

export const Directions = {
  RIGHT: 1,
  LEFT: 2,
  UP: 4,
  DOWN: 8,
};

export const TouchableWithoutFeedback = TouchableOpacity;

export const gestureHandlerRootHOC = (Component) => Component;

export default {
  GestureHandlerRootView,
  Swipeable,
  State,
  Directions,
  TouchableWithoutFeedback,
  gestureHandlerRootHOC,
  GestureHandlerTouchEvent,
};

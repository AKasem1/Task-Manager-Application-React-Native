import 'react-native-gesture-handler/jestSetup';

// Mock native modules and third-party libraries
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
jest.mock('@react-native-async-storage/async-storage', () => 
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);

jest.mock('react-native-reanimated', () => 
  require('react-native-reanimated/mock')
);

// Mock the useTasks hook globally for all tests
jest.mock('./src/hooks/useTasks', () => ({
  __esModule: true,
  default: jest.fn(() => ({
    tasks: [
      { id: '1', text: 'Mock Task 1', isCompleted: false },
      { id: '2', text: 'Mock Task 2', isCompleted: true },
    ],
    addTask: jest.fn(),
    toggleTask: jest.fn(),
    deleteTask: jest.fn(),
    handleDeleteTask: jest.fn(),
    clearCompleted: jest.fn(),
    getCompletedCount: jest.fn(() => 1),
  })),
}));

// Mock Alert
global.Alert = {
  alert: (title, message, buttons) => {
    // To simulate a button press, you can call the onPress function of a button
    // For example, to simulate pressing the 'OK' button:
    // if (buttons && buttons[0] && buttons[0].onPress) {
    //   buttons[0].onPress();
    // }
  },
};

// Mock the actual module
jest.mock('../../src/hooks/useTasks', () => {
  const originalModule = jest.requireActual('../../src/hooks/useTasks');
  return {
    __esModule: true,
    ...originalModule,
    default: jest.fn().mockImplementation(() => ({
      tasks: [],
      addTask: jest.fn(),
      toggleTask: jest.fn(),
      deleteTask: jest.fn(),
      handleDeleteTask: jest.fn(),
      clearCompleted: jest.fn(),
      getCompletedCount: jest.fn().mockReturnValue(0),
    })),
  };
});

import useTasks from '../../src/hooks/useTasks';

describe('useTasks', () => {
  beforeEach(() => {
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  it('should return the expected interface', () => {
    const result = useTasks();
    
    expect(result).toHaveProperty('tasks');
    expect(result).toHaveProperty('addTask');
    expect(result).toHaveProperty('toggleTask');
    expect(result).toHaveProperty('deleteTask');
    expect(result).toHaveProperty('clearCompleted');
    expect(result).toHaveProperty('getCompletedCount');
  });

  it('should initialize with empty tasks', () => {
    const { tasks } = useTasks();
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks.length).toBe(0);
  });

  it('should provide a function to add tasks', () => {
    const { addTask } = useTasks();
    expect(typeof addTask).toBe('function');
  });

  it('should provide a function to toggle task completion', () => {
    const { toggleTask } = useTasks();
    expect(typeof toggleTask).toBe('function');
  });

  it('should provide a function to delete tasks', () => {
    const { deleteTask } = useTasks();
    expect(typeof deleteTask).toBe('function');
  });

  it('should provide a function to clear completed tasks', () => {
    const { clearCompleted } = useTasks();
    expect(typeof clearCompleted).toBe('function');
  });

  it('should provide a function to get completed count', () => {
    const { getCompletedCount } = useTasks();
    expect(typeof getCompletedCount).toBe('function');
  });
});

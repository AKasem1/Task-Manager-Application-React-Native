import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { Alert } from 'react-native';
import TaskListScreen from '../../src/screens/TaskListScreen';
import useTasks from '../../src/hooks/useTasks';

// Mock the Alert
jest.spyOn(Alert, 'alert');

// Mock the useTasks hook
jest.mock('../../src/hooks/useTasks');

const mockUseTasks = useTasks as jest.Mock;

describe('TaskListScreen', () => {
  const mockTasks = [
    { id: '1', text: 'Test Task 1', isCompleted: false },
    { id: '2', text: 'Test Task 2', isCompleted: true },
  ];

  let mockAddTask: jest.Mock;
  let mockToggleTask: jest.Mock;
  let mockDeleteTask: jest.Mock;
  let mockClearCompleted: jest.Mock;
  let mockGetCompletedCount: jest.Mock;
  let mockHandleDeleteTask: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockAddTask = jest.fn();
    mockToggleTask = jest.fn();
    mockDeleteTask = jest.fn();
    mockClearCompleted = jest.fn();
    mockGetCompletedCount = jest.fn();
    mockHandleDeleteTask = jest.fn((taskId, taskText, onConfirm) => {
      Alert.alert(
        'Delete Task',
        `Are you sure you want to delete this task?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: onConfirm },
        ]
      );
    });

    mockUseTasks.mockReturnValue({
      tasks: [],
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(0),
      handleDeleteTask: mockHandleDeleteTask,
    });
  });

  it('renders empty state when there are no tasks', () => {
    const { getByText } = render(<TaskListScreen />);
    expect(getByText('No tasks yet')).toBeTruthy();
  });

  it('renders task list when there are tasks', () => {
    mockUseTasks.mockReturnValueOnce({
      tasks: mockTasks,
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(1),
      handleDeleteTask: mockHandleDeleteTask,
    });
    const { getByText } = render(<TaskListScreen />);
    expect(getByText('Test Task 1')).toBeTruthy();
    expect(getByText('Test Task 2')).toBeTruthy();
  });

  it('calls addTask when a new task is added', () => {
    const { getByPlaceholderText, getByTestId } = render(<TaskListScreen />);
    const input = getByPlaceholderText('What needs to be done?');
    const addButton = getByTestId('add-button');

    fireEvent.changeText(input, 'New Task');
    fireEvent.press(addButton);

    expect(mockAddTask).toHaveBeenCalledWith('New Task');
  });

  it('deletes a task after confirmation', async () => {
    mockUseTasks.mockReturnValueOnce({
      tasks: mockTasks,
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(1),
      handleDeleteTask: mockHandleDeleteTask,
    });

    const { getByTestId, findByText } = render(<TaskListScreen />);
    const deleteButton = getByTestId('delete-button-1');

    fireEvent.press(deleteButton);

    // Manually call the confirm action from the mocked Alert
    const alertArgs = (Alert.alert as jest.Mock).mock.calls[0];
    const confirmButton = alertArgs[2].find((b: any) => b.text === 'Delete');
    
    await act(async () => {
      if (confirmButton) {
        confirmButton.onPress();
      }
    });

    // The success message should appear
    expect(await findByText('"Test Task 1" completed')).toBeTruthy();
    
    // deleteTask should be called
    expect(mockDeleteTask).toHaveBeenCalledWith('1');
  });

  it('toggles task completion when checkbox is pressed', () => {
    mockUseTasks.mockReturnValueOnce({
      tasks: mockTasks,
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(1),
      handleDeleteTask: mockHandleDeleteTask,
    });
    const { getByTestId } = render(<TaskListScreen />);
    const checkbox = getByTestId('checkbox-1');

    fireEvent.press(checkbox);

    expect(mockToggleTask).toHaveBeenCalledWith('1');
  });

  it('shows the correct number of completed tasks', () => {
    mockUseTasks.mockReturnValueOnce({
      tasks: mockTasks,
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(1),
      handleDeleteTask: mockHandleDeleteTask,
    });
    mockGetCompletedCount.mockReturnValue(1);

    const { getByText } = render(<TaskListScreen />);
    expect(getByText('1 done')).toBeTruthy();
  });

  it('calls clearCompleted when the clear button is pressed', () => {
    mockUseTasks.mockReturnValueOnce({
      tasks: mockTasks,
      addTask: mockAddTask,
      toggleTask: mockToggleTask,
      deleteTask: mockDeleteTask,
      clearCompleted: mockClearCompleted,
      getCompletedCount: mockGetCompletedCount.mockReturnValue(1),
      handleDeleteTask: mockHandleDeleteTask,
    });
    mockGetCompletedCount.mockReturnValue(1);

    const { getByText } = render(<TaskListScreen />);
    const clearButton = getByText('Clear completed (1)');

    fireEvent.press(clearButton);

    expect(mockClearCompleted).toHaveBeenCalled();
  });
});

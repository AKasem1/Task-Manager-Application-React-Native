import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import TaskInput from '../../src/components/TaskInput';

// Mocks are automatically used from __mocks__ directory

describe('TaskInput', () => {
  const mockOnAddTask = jest.fn();
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByPlaceholderText } = render(
      <TaskInput onAddTask={mockOnAddTask} />
    );
    
    expect(getByPlaceholderText('What needs to be done?')).toBeTruthy();
  });

  it('calls onAddTask and clears input when the add button is pressed', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <TaskInput onAddTask={mockOnAddTask} />
    );

    const input = getByPlaceholderText('What needs to be done?');
    const addButton = getByTestId('add-button');

    fireEvent.changeText(input, 'New Task');
    fireEvent.press(addButton);

    expect(mockOnAddTask).toHaveBeenCalledWith('New Task');
    expect(input.props.value).toBe('');
  });

  it('disables the add button when input is empty', () => {
    const { getByTestId } = render(
      <TaskInput onAddTask={mockOnAddTask} />
    );

    const addButton = getByTestId('add-button');
    expect(addButton.props.disabled).toBe(true);
  });

  it('trims whitespace from task text', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <TaskInput onAddTask={mockOnAddTask} />
    );
    
    const input = getByPlaceholderText('What needs to be done?');
    const addButton = getByTestId('add-button');
    
    fireEvent.changeText(input, '   Task with spaces   ');
    fireEvent.press(addButton);
    
    expect(mockOnAddTask).toHaveBeenCalledWith('Task with spaces');
  });
});

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';

// Mock the Swipeable component for react-native-gesture-handler
const mockSwipeable = ({ children, renderRightActions, ...props }: any) => ({
  children,
  renderRightActions,
  ...props
});

// Mocks are automatically used from __mocks__ directory

import TaskItem from '../../src/components/TaskItem';

describe('TaskItem', () => {
  const mockToggle = jest.fn();
  const mockDelete = jest.fn();
  
  const defaultProps = {
    id: '1',
    text: 'Test Task',
    isCompleted: false,
    onToggle: mockToggle,
    onDelete: mockDelete,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders task text correctly', () => {
    const { getByText } = render(<TaskItem {...defaultProps} />);
    expect(getByText('Test Task')).toBeTruthy();
  });

  it('shows task as completed when isCompleted is true', () => {
    const { getByTestId } = render(
      <TaskItem {...defaultProps} isCompleted={true} />
    );
    
    const checkbox = getByTestId(`checkbox-${defaultProps.id}`);
    expect(checkbox.props.accessibilityState.checked).toBe(true);
  });

  it('calls onToggle when checkbox is pressed', () => {
    const { getByTestId } = render(<TaskItem {...defaultProps} />);
    
    const checkbox = getByTestId(`checkbox-${defaultProps.id}`);
    fireEvent.press(checkbox);
    
    expect(mockToggle).toHaveBeenCalledWith('1');
  });

  it('calls onDelete when delete button is pressed', () => {
    const { getByTestId } = render(<TaskItem {...defaultProps} />);
    
    const deleteButton = getByTestId(`delete-button-${defaultProps.id}`);
    fireEvent.press(deleteButton);
    
    expect(mockDelete).toHaveBeenCalledWith('1');
  });

  it('applies completed styles when task is completed', () => {
    const { getByTestId } = render(
      <TaskItem {...defaultProps} isCompleted={true} />
    );
    
    const text = getByTestId(`task-text-${defaultProps.id}`);
    const textStyle = text.props.style.find(
      (s: { textDecorationLine?: string }) => s && s.textDecorationLine
    );

    expect(textStyle).toBeDefined();
    expect(textStyle.textDecorationLine).toBe('line-through');
  });
});

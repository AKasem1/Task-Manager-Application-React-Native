import { useState, useCallback } from 'react';
import { Alert } from 'react-native';

export interface Task {
  id: string;
  text: string;
  isCompleted: boolean;
}

interface UseTasksReturn {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  handleDeleteTask: (taskId: string, taskText: string, onConfirm: () => void, onCancel?: () => void) => void;
  clearCompleted: () => void;
  getCompletedCount: () => number;
}

/**
 * Custom hook for managing tasks.
 * This includes adding, toggling, deleting, and clearing completed tasks.
 */
const useTasks = (): UseTasksReturn => {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Adds a new task to the list.
  const addTask = useCallback((text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text: text.trim(),
      isCompleted: false,
    };
    setTasks(prevTasks => [...prevTasks, newTask]);
  }, []);


  

  // Toggles the completion status of a task.
  const toggleTask = useCallback((taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId 
          ? { ...task, isCompleted: !task.isCompleted } 
          : task
      )
    );
  }, []);

  // Deletes a task from the list.
  const deleteTask = useCallback((taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  }, []);

  // Removes all completed tasks from the list.
  const clearCompleted = useCallback(() => {
    setTasks(prevTasks => prevTasks.filter(task => !task.isCompleted));
  }, []);

  // Returns the number of completed tasks.
  const getCompletedCount = useCallback(() => {
    return tasks.filter(task => task.isCompleted).length;
  }, [tasks]);

  // Shows a confirmation dialog before deleting a task.
  // This provides a better user experience by preventing accidental deletions.
  const handleDeleteTask = useCallback((taskId: string, taskText: string, onConfirm: () => void, onCancel?: () => void) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${taskText}"?`,
      [
        {
          text: 'Cancel',
          onPress: onCancel,
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // First, trigger the animation and success message
            onConfirm();
            // Then remove the task from the list after the animation completes
            setTimeout(() => {
              deleteTask(taskId);
            }, 350); // Slightly longer than the animation duration
          },
        },
      ]
    );
  }, [deleteTask]);

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
    handleDeleteTask,
    clearCompleted,
    getCompletedCount,
  };
};

export default useTasks;

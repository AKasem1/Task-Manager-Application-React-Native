import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StatusBar, 
  TouchableOpacity, 
  Animated, 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';
import useTasks, { Task } from '../hooks/useTasks';
import { styles } from './TaskListScreen.style';

const TaskListScreen: React.FC = () => {
  const { 
    tasks, 
    addTask, 
    toggleTask, 
    deleteTask, 
    handleDeleteTask, 
    clearCompleted, 
    getCompletedCount 
  } = useTasks();
  
  const completedCount = getCompletedCount();

  const [deletedTaskText, setDeletedTaskText] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);


  const handleDeleteWithFeedback = (
    taskId: string, 
    taskText: string, 
    onCancel: () => void
  ) => {
    // This function is called when the user confirms the deletion of a task.
    // It shows a success message and then removes the task from the list.
    const onConfirm = () => {
      setDeletedTaskText(taskText);
      setShowSuccess(true);
      deleteTask(taskId);
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 2000);
    };
    
    handleDeleteTask(taskId, taskText, onConfirm, onCancel);
  };

  // Show all tasks
  const visibleTasks = tasks;

  const renderItem = ({ item }: { item: Task }) => (
    <TaskItem
      id={item.id}
      text={item.text}
      isCompleted={item.isCompleted}
      onToggle={toggleTask}
      onDelete={(id, onCancel) => handleDeleteWithFeedback(id, item.text, onCancel)}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#6C63FF', '#8B7FFE']}
        style={styles.headerGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.header}>
          <Text style={styles.headerText}>My Tasks</Text>
          <View style={styles.taskCountContainer}>
            <Text style={styles.taskCountText}>
              {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
            </Text>
            <View style={styles.completedCountBadge}>
              <Text style={styles.completedCountText}>
                {completedCount} done
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {showSuccess && (
        <Animated.View 
          style={[
            styles.successContainer,
            { transform: [{ translateY: 0 }] }
          ]}
        >
          <Ionicons name="checkmark-circle" size={20} color="white" />
          <Text style={styles.successText}>
            "{deletedTaskText}" completed
          </Text>
        </Animated.View>
      )}

      <View style={styles.content}>
        <TaskInput onAddTask={addTask} />
        <FlatList
          data={visibleTasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="checkmark-done-circle-outline" size={64} color="#E0E0E0" />
              <Text style={styles.emptyTitle}>No tasks yet</Text>
              <Text style={styles.emptyText}>Add a task to get started</Text>
            </View>
          }
        />

        {completedCount > 0 && (
          <TouchableOpacity 
            style={styles.clearButton}
            onPress={clearCompleted}
          >
            <Text style={styles.clearButtonText}>
              Clear completed ({completedCount})
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};


export default TaskListScreen;

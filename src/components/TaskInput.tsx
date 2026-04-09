import { useState, useRef, useEffect } from 'react';
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  Animated, 
  StyleProp,
  ViewStyle,
  Text,
  KeyboardTypeOptions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { styles } from './TaskInput.style';

interface TaskInputProps {
  onAddTask: (task: string) => void;
}

/**
 * A component for adding new tasks.
 * It includes a text input and an add button.
 * It also has a shake animation for when the user tries to add an empty task.
 */
const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [task, setTask] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isFocused ? 1.02 : 1,
      useNativeDriver: true,
    }).start();
  }, [isFocused]);

  // This function is called when the user presses the add button.
  // It trims the task text and calls the `onAddTask` prop.
  // If the input is empty, it triggers a shake animation to provide feedback to the user.
  const handleAddTask = () => {
    if (task.trim()) {
      onAddTask(task.trim());
      setTask('');
    } else {
      // Shake animation for empty input
      Animated.sequence([
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnim, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
  };

  const inputTranslateX = shakeAnim.interpolate({
    inputRange: [-10, 0, 10],
    outputRange: [-5, 0, 5],
  });

  return (
    <Animated.View 
      style={[
        styles.container,
        { 
          transform: [
            { scale: scaleAnim },
            { translateX: inputTranslateX }
          ]
        }
      ]}
    >
      <View style={styles.inputContainer}>
        <Ionicons 
          name="add-circle-outline" 
          size={24} 
          color="#6C63FF" 
          style={styles.icon}
        />
        <TextInput
          style={styles.input}
          value={task}
          onChangeText={setTask}
          placeholder="What needs to be done?"
          placeholderTextColor="#A0A0A0"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={handleAddTask}
          returnKeyType="done"
        />
      </View>
      <TouchableOpacity
        testID="add-button"
        style={[styles.addButton, !task.trim() && styles.addButtonDisabled]}
        onPress={handleAddTask}
        disabled={!task.trim()}
      >
        <Ionicons name="add" size={24} color="#6C63FF" />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TaskInput;

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { styles } from './TaskItem.style';

interface TaskItemProps {
  id: string;
  text: string;
  isCompleted: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string, onCancel: () => void) => void;
}

/**
 * A single task item in the list.
 * It displays the task text and a checkbox to mark it as complete.
 * It also has a delete button to remove the task from the list.
 */
const TaskItem: React.FC<TaskItemProps> = ({
  id,
  text,
  isCompleted,
  onToggle,
  onDelete,
}) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;
  const [isDeleting, setIsDeleting] = useState(false);

  // Animate the task item when the user presses it.
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  // Animate the task item back to its original state when the user releases it.
  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  // This function is called when the user presses the delete button.
  // It sets the `isDeleting` state to true to disable the button and then calls the `onDelete` prop.
  const handleDelete = () => {
    if (isDeleting) return;

    setIsDeleting(true);

    onDelete(id, () => setIsDeleting(false));

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  // Clean up animation values when component unmounts
  React.useEffect(() => {
    return () => {
      translateX.setValue(0);
      opacity.setValue(1);
    };
  }, []);

  const handleToggle = () => {
    onToggle(id);
    Haptics.selectionAsync();
  };

  return (
    <Animated.View
      testID={`task-item-${id}`}
      style={[
        styles.container,
        {
          transform: [
            { scale: scaleValue },
            { translateX: translateX },
          ],
          opacity: opacity,
        },
      ]}
    >
      <TouchableWithoutFeedback
        testID={`checkbox-${id}`}
        onPress={handleToggle}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityState={{ checked: isCompleted }}
      >
        <View style={[styles.checkbox, isCompleted && styles.checkboxChecked]}>
          {isCompleted && (
            <Ionicons name="checkmark" size={16} color="#FFFFFF" />
          )}
        </View>
      </TouchableWithoutFeedback>

      <View style={styles.textContainer}>
        <Text
          testID={`task-text-${id}`}
          style={[styles.text, isCompleted && styles.textCompleted]}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>

      <TouchableOpacity
        testID={`delete-button-${id}`}
        style={styles.deleteButton}
        onPress={handleDelete}
        activeOpacity={0.7}
        disabled={isDeleting}
      >
        <Ionicons
          name="trash-outline"
          size={22}
          color="#FF6B6B"
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

export default TaskItem;

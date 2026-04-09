import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TaskListScreen from './src/screens/TaskListScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <TaskListScreen />
    </SafeAreaProvider>
  );
}

registerRootComponent(App);

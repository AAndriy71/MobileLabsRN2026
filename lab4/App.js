import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FileManagerScreen } from './screens/FileManagerScreen';
import { FileViewerScreen } from './screens/FileViewerScreen';
import { FileInfoScreen } from './screens/FileInfoScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#007AFF' }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' } }}>
          <Stack.Screen name="FileManager" component={FileManagerScreen} options={{ title: '📁 Файловий менеджер' }} />
          <Stack.Screen name="FileViewer" component={FileViewerScreen} options={{ title: '📄 Перегляд файлу' }} />
          <Stack.Screen name="FileInfo" component={FileInfoScreen} options={{ title: 'ℹ️ Інформація' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

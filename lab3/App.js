import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GameScreen } from './screens/GameScreen';
import { ChallengesScreen } from './screens/ChallengesScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { GameProvider } from './context/GameContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <GameProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ color, size }) => {
                const icons = {
                  Клікер: 'hand-left',
                  Завдання: 'list',
                  Налаштування: 'settings',
                };
                return <Ionicons name={icons[route.name]} size={size} color={color} />;
              },
              tabBarActiveTintColor: '#007AFF',
              tabBarInactiveTintColor: '#999',
            })}
          >
            <Tab.Screen name="Клікер" component={GameScreen} />
            <Tab.Screen name="Завдання" component={ChallengesScreen} />
            <Tab.Screen name="Налаштування" component={SettingsScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </GameProvider>
    </SafeAreaProvider>
  );
}

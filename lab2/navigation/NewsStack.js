import { createStackNavigator } from '@react-navigation/stack';
import { MainScreen } from '../screens/MainScreen';
import { DetailsScreen } from '../screens/DetailsScreen';

const Stack = createStackNavigator();

export function NewsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={MainScreen} options={{ title: 'Новини' }} />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={({ route }) => ({ title: route.params?.title || 'Деталі' })}
      />
    </Stack.Navigator>
  );
}

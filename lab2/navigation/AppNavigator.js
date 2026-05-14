import { createDrawerNavigator } from '@react-navigation/drawer';
import { NewsStack } from './NewsStack';
import { ContactsScreen } from '../screens/ContactsScreen';
import { CustomDrawer } from '../components/CustomDrawer';

const Drawer = createDrawerNavigator();

export function AppNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="NewsStack" component={NewsStack} options={{ title: 'Новини' }} />
      <Drawer.Screen name="Contacts" component={ContactsScreen} options={{ title: 'Контакти' }} />
    </Drawer.Navigator>
  );
}

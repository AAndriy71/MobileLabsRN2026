import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

export function CustomDrawer(props) {
  const { navigation, state } = props;
  const currentRoute = state.routeNames[state.index];

  const menuItems = [
    { name: 'NewsStack', label: 'Новини', icon: 'newspaper-outline' },
    { name: 'Contacts', label: 'Контакти', icon: 'people-outline' },
  ];

  return (
    <DrawerContentScrollView {...props}>
      {/* Профіль */}
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#fff" />
        </View>
        <Text style={styles.name}>Антонюк Андрій</Text>
        <Text style={styles.group}>ЗІПЗ 22-1</Text>
      </View>

      {/* Меню */}
      <View style={styles.menu}>
        {menuItems.map((item) => {
          const isActive = currentRoute === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.menuItem, isActive && styles.menuItemActive]}
              onPress={() => navigation.navigate(item.name)}
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={isActive ? '#007AFF' : '#555'}
              />
              <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  profile: {
    alignItems: 'center', padding: 24,
    borderBottomWidth: 1, borderBottomColor: '#eee', marginBottom: 8,
  },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: '#007AFF', alignItems: 'center', justifyContent: 'center',
    marginBottom: 12,
  },
  name: { fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  group: { fontSize: 13, color: '#888' },
  menu: { paddingHorizontal: 12 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    paddingVertical: 12, paddingHorizontal: 12,
    borderRadius: 10, marginBottom: 4,
  },
  menuItemActive: { backgroundColor: '#EAF3FF' },
  menuLabel: { fontSize: 16, color: '#555' },
  menuLabelActive: { color: '#007AFF', fontWeight: '600' },
});

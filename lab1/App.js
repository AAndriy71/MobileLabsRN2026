import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  View, Text, Image, ScrollView,
  TextInput, TouchableOpacity, FlatList, StyleSheet
} from 'react-native';

const Tab = createMaterialTopTabNavigator();

// ── Екран 1: Новини ──────────────────────────────────────────────
const news = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  title: 'Заголовок новини',
  date: 'Дата новини',
  text: 'Короткий текст новини',
}));

function HomeScreen() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Новини</Text>}
        renderItem={({ item }) => (
          <View style={styles.newsItem}>
            <View style={styles.newsImage} />
            <View style={styles.newsText}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsDate}>{item.date}</Text>
              <Text style={styles.newsBody}>{item.text}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

// ── Екран 2: Фотогалерея ─────────────────────────────────────────
const photos = Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));

function GalleryScreen() {
  return (
    <FlatList
      data={photos}
      keyExtractor={(item) => item.id}
      numColumns={2}
      contentContainerStyle={styles.gallery}
      renderItem={() => <View style={styles.galleryItem} />}
    />
  );
}

// ── Екран 3: Профіль / Реєстрація ────────────────────────────────
function ProfileScreen() {
  return (
    <ScrollView contentContainerStyle={styles.form}>
      <Text style={styles.sectionTitle}>Реєстрація</Text>
      {['Електронна пошта', 'Пароль', 'Пароль (ще раз)', 'Прізвище', "Ім'я"].map((label) => (
        <View key={label} style={styles.inputGroup}>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            style={styles.input}
            secureTextEntry={label.toLowerCase().includes('пароль')}
          />
        </View>
      ))}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Зареєструватися</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ── Header ────────────────────────────────────────────────────────
function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerLogo}>
        <Ionicons name="school" size={28} color="#c00" />
        <Text style={styles.headerLogoText}>{'ЖИТОМИРСЬКА\nПОЛІТЕХНІКА'}</Text>
      </View>
      <Text style={styles.headerTitle}>FirstMobileApp</Text>
    </View>
  );
}

// ── Footer ────────────────────────────────────────────────────────
function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Антонюк Андрій, ЗІПЗ 22-1</Text>
    </View>
  );
}

// ── App ───────────────────────────────────────────────────────────
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Header />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ color }) => {
              const icons = { Головна: 'home', Фотогалерея: 'images', Профіль: 'person' };
              return <Ionicons name={icons[route.name]} size={20} color={color} />;
            },
            tabBarShowIcon: true,
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: '#999',
            tabBarIndicatorStyle: { backgroundColor: '#007AFF' },
          })}
        >
          <Tab.Screen name="Головна" component={HomeScreen} />
          <Tab.Screen name="Фотогалерея" component={GalleryScreen} />
          <Tab.Screen name="Профіль" component={ProfileScreen} />
        </Tab.Navigator>
        <Footer />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

// ── Стилі ─────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff',
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  headerLogo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerLogoText: { fontSize: 9, color: '#333', lineHeight: 13 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#000' },
  footer: {
    paddingVertical: 8, alignItems: 'center',
    borderTopWidth: 1, borderTopColor: '#eee', backgroundColor: '#fff',
  },
  footerText: { fontSize: 12, color: '#888', fontStyle: 'italic' },
  screen: { flex: 1, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  newsItem: { flexDirection: 'row', padding: 10, gap: 10 },
  newsImage: { width: 60, height: 60, backgroundColor: '#ddd', borderRadius: 4 },
  newsText: { flex: 1 },
  newsTitle: { fontSize: 14, fontWeight: 'bold' },
  newsDate: { fontSize: 11, color: '#999' },
  newsBody: { fontSize: 11, color: '#555' },
  gallery: { padding: 4 },
  galleryItem: {
    flex: 1, margin: 4, height: 150,
    backgroundColor: '#f0f0f0', borderRadius: 6, borderWidth: 1, borderColor: '#ddd',
  },
  form: { padding: 16 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 13, color: '#555', marginBottom: 4 },
  input: { borderBottomWidth: 1, borderBottomColor: '#ccc', paddingVertical: 6, fontSize: 14 },
  button: {
    backgroundColor: '#007AFF', borderRadius: 6,
    paddingVertical: 14, alignItems: 'center', marginTop: 16,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
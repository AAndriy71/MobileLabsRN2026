import { View, Text, Switch, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';

export function SettingsScreen() {
  const { darkMode, setDarkMode, score } = useGame();
  const bg = darkMode ? '#1a1a2e' : '#f0f4ff';
  const cardBg = darkMode ? '#16213e' : '#fff';
  const textColor = darkMode ? '#fff' : '#000';

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.label, { color: textColor }]}>Темна тема</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ true: '#007AFF' }} />
      </View>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.label, { color: textColor }]}>Поточний рахунок</Text>
        <Text style={styles.scoreVal}>{score} очок</Text>
      </View>
      <View style={[styles.card, { backgroundColor: cardBg }]}>
        <Text style={[styles.label, { color: textColor }]}>Студент</Text>
        <Text style={[styles.sub, { color: darkMode ? '#aaa' : '#666' }]}>Антонюк Андрій</Text>
        <Text style={[styles.sub, { color: darkMode ? '#aaa' : '#666' }]}>ЗІПЗ 22-1</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  card: {
    borderRadius: 12, padding: 16,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  label: { fontSize: 16, fontWeight: '500' },
  scoreVal: { fontSize: 18, fontWeight: 'bold', color: '#007AFF' },
  sub: { fontSize: 13 },
});

import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { Ionicons } from '@expo/vector-icons';

export function ChallengesScreen() {
  const { challenges, darkMode } = useGame();
  const bg = darkMode ? '#1a1a2e' : '#f0f4ff';
  const textColor = darkMode ? '#fff' : '#000';
  const cardBg = darkMode ? '#16213e' : '#fff';

  return (
    <FlatList
      data={challenges}
      keyExtractor={(item) => item.id}
      style={{ backgroundColor: bg }}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => {
        const done = item.progress >= item.target;
        const pct = Math.min(item.progress / item.target, 1);
        return (
          <View style={[styles.card, { backgroundColor: cardBg }]}>
            <View style={styles.row}>
              <Ionicons
                name={done ? 'checkmark-circle' : 'ellipse-outline'}
                size={24}
                color={done ? '#34C759' : '#ccc'}
              />
              <View style={styles.info}>
                <Text style={[styles.title, { color: textColor }]}>{item.title}</Text>
                <Text style={styles.desc}>{item.description}</Text>
                <View style={styles.barBg}>
                  <View style={[styles.barFill, { width: `${pct * 100}%` }]} />
                </View>
                <Text style={styles.progress}>{item.progress}/{item.target}</Text>
              </View>
            </View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  card: { borderRadius: 12, padding: 16, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  info: { flex: 1 },
  title: { fontSize: 15, fontWeight: '600', marginBottom: 2 },
  desc: { fontSize: 12, color: '#888', marginBottom: 8 },
  barBg: { height: 6, backgroundColor: '#eee', borderRadius: 3, marginBottom: 4 },
  barFill: { height: 6, backgroundColor: '#007AFF', borderRadius: 3 },
  progress: { fontSize: 11, color: '#aaa', textAlign: 'right' },
});

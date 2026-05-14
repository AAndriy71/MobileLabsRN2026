import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as FileSystem from 'expo-file-system';

const formatGB = (bytes) => (bytes / 1024 / 1024 / 1024).toFixed(1) + ' GB';

export function StorageStats() {
  const [total, setTotal] = useState(null);
  const [free, setFree] = useState(null);

  useEffect(() => {
    Promise.all([
      FileSystem.getTotalDiskCapacityAsync(),
      FileSystem.getFreeDiskStorageAsync(),
    ]).then(([t, f]) => { setTotal(t); setFree(f); });
  }, []);

  if (!total) return null;

  const used = total - free;
  const pct = (used / total) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💾 Пам'ять пристрою</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${pct}%` }]} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Зайнято: <Text style={styles.val}>{formatGB(used)}</Text></Text>
        <Text style={styles.label}>Вільно: <Text style={styles.val}>{formatGB(free)}</Text></Text>
        <Text style={styles.label}>Всього: <Text style={styles.val}>{formatGB(total)}</Text></Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#fff', padding: 14, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 13, fontWeight: '600', marginBottom: 8, color: '#555' },
  barBg: { height: 8, backgroundColor: '#eee', borderRadius: 4, marginBottom: 8 },
  barFill: { height: 8, backgroundColor: '#007AFF', borderRadius: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 11, color: '#888' },
  val: { color: '#333', fontWeight: '600' },
});

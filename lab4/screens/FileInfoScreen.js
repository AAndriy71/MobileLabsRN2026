import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';

const formatSize = (bytes) => {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const formatDate = (ts) => {
  if (!ts) return '—';
  return new Date(ts * 1000).toLocaleString('uk-UA');
};

const getExt = (name) => {
  const parts = name.split('.');
  return parts.length > 1 ? parts.pop().toUpperCase() : '—';
};

export function FileInfoScreen({ route }) {
  const { uri, name } = route.params;
  const [info, setInfo] = useState(null);

  useEffect(() => {
    FileSystem.getInfoAsync(uri, { size: true, md5: false }).then(setInfo);
  }, []);

  const rows = info ? [
    { icon: 'document-text', label: 'Назва', value: name },
    { icon: 'code', label: 'Тип', value: getExt(name) },
    { icon: 'scale', label: 'Розмір', value: formatSize(info.size) },
    { icon: 'time', label: 'Змінено', value: formatDate(info.modificationTime) },
    { icon: 'link', label: 'Шлях', value: uri },
  ] : [];

  return (
    <View style={styles.container}>
      <View style={styles.iconWrap}>
        <Ionicons name="document-text" size={60} color="#007AFF" />
        <Text style={styles.fileName}>{name}</Text>
      </View>
      {rows.map((row) => (
        <View key={row.label} style={styles.row}>
          <Ionicons name={row.icon} size={20} color="#007AFF" style={styles.rowIcon} />
          <View style={styles.rowInfo}>
            <Text style={styles.rowLabel}>{row.label}</Text>
            <Text style={styles.rowValue} numberOfLines={row.label === 'Шлях' ? 2 : 1}>{row.value}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  iconWrap: { alignItems: 'center', marginVertical: 24 },
  fileName: { fontSize: 18, fontWeight: 'bold', marginTop: 8 },
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 12,
    padding: 14, marginBottom: 10, gap: 12,
  },
  rowIcon: { width: 24 },
  rowInfo: { flex: 1 },
  rowLabel: { fontSize: 12, color: '#999', marginBottom: 2 },
  rowValue: { fontSize: 15, color: '#333' },
});

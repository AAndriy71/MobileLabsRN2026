import { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  ActivityIndicator, StyleSheet, Image
} from 'react-native';
import { generateNews } from '../data/mockData';

export function MainScreen({ navigation }) {
  const [news, setNews] = useState(generateNews(1, 10));
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(2);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setNews(generateNews(1, 10));
      setPage(2);
      setRefreshing(false);
    }, 1500);
  }, []);

  const onEndReached = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setNews((prev) => [...prev, ...generateNews(page * 10 + 1, 10)]);
      setPage((p) => p + 1);
      setLoading(false);
    }, 1000);
  };

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.id}
      refreshing={refreshing}
      onRefresh={onRefresh}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={5}
      ListHeaderComponent={
        <Text style={styles.header}>📰 Стрічка новин</Text>
      }
      ListFooterComponent={
        loading ? <ActivityIndicator style={{ margin: 16 }} color="#007AFF" /> : null
      }
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => navigation.navigate('Details', { id: item.id, title: item.title, description: item.description, date: item.date })}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <View style={styles.info}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
          </View>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 16 },
  item: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', gap: 12 },
  image: { width: 70, height: 70, borderRadius: 8, backgroundColor: '#eee' },
  info: { flex: 1 },
  title: { fontSize: 15, fontWeight: 'bold', marginBottom: 2 },
  date: { fontSize: 11, color: '#999', marginBottom: 4 },
  desc: { fontSize: 12, color: '#555' },
  separator: { height: 1, backgroundColor: '#f0f0f0', marginHorizontal: 12 },
});

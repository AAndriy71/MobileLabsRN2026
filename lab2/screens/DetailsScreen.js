import { View, Text, ScrollView, StyleSheet } from 'react-native';

export function DetailsScreen({ route }) {
  const { title, description, date } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.date}>📅 {date}</Text>
      <View style={styles.imagePlaceholder} />
      <Text style={styles.body}>
        {description}{'\n\n'}
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
        exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.{'\n\n'}
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
        fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  date: { fontSize: 13, color: '#999', marginBottom: 16 },
  imagePlaceholder: {
    height: 200, backgroundColor: '#eee',
    borderRadius: 12, marginBottom: 16,
  },
  body: { fontSize: 15, lineHeight: 24, color: '#333' },
});

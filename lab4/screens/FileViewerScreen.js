import { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import * as FileSystem from 'expo-file-system';

export function FileViewerScreen({ route, navigation }) {
  const { uri, name } = route.params;
  const [content, setContent] = useState('');
  const [edited, setEdited] = useState(false);

  useEffect(() => {
    FileSystem.readAsStringAsync(uri).then(setContent);
    navigation.setOptions({ title: `📄 ${name}` });
  }, []);

  const save = async () => {
    await FileSystem.writeAsStringAsync(uri, content);
    setEdited(false);
    Alert.alert('Збережено', 'Файл успішно збережено');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.editor}
        value={content}
        onChangeText={(t) => { setContent(t); setEdited(true); }}
        multiline
        textAlignVertical="top"
        placeholder="Файл порожній..."
      />
      {edited && (
        <TouchableOpacity style={styles.saveBtn} onPress={save}>
          <Text style={styles.saveBtnText}>💾 Зберегти зміни</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  editor: { flex: 1, padding: 16, fontSize: 14, lineHeight: 22, fontFamily: 'monospace' },
  saveBtn: {
    margin: 16, backgroundColor: '#007AFF',
    borderRadius: 12, padding: 16, alignItems: 'center',
  },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

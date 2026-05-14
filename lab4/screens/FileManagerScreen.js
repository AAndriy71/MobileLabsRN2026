import { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  TextInput, Modal, Alert, StyleSheet, ActivityIndicator
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';
import { StorageStats } from '../components/StorageStats';

const ROOT = FileSystem.documentDirectory;

export function FileManagerScreen({ navigation }) {
  const [currentPath, setCurrentPath] = useState(ROOT);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState('folder'); // 'folder' | 'file'
  const [inputName, setInputName] = useState('');
  const [inputContent, setInputContent] = useState('');

  const loadDirectory = useCallback(async (path) => {
    setLoading(true);
    try {
      const contents = await FileSystem.readDirectoryAsync(path);
      const detailed = await Promise.all(
        contents.map(async (name) => {
          const uri = path + name;
          const info = await FileSystem.getInfoAsync(uri);
          return { name, uri, isDirectory: info.isDirectory, size: info.size, modTime: info.modificationTime };
        })
      );
      const sorted = detailed.sort((a, b) => {
        if (a.isDirectory && !b.isDirectory) return -1;
        if (!a.isDirectory && b.isDirectory) return 1;
        return a.name.localeCompare(b.name);
      });
      setItems(sorted);
    } catch (e) {
      setItems([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadDirectory(currentPath); }, [currentPath]);

  const goUp = () => {
    if (currentPath === ROOT) return;
    const parts = currentPath.slice(0, -1).split('/');
    parts.pop();
    setCurrentPath(parts.join('/') + '/');
  };

  const openItem = (item) => {
    if (item.isDirectory) {
      setCurrentPath(item.uri + '/');
    } else {
      navigation.navigate('FileViewer', { uri: item.uri, name: item.name, onSave: () => loadDirectory(currentPath) });
    }
  };

  const createFolder = async () => {
    if (!inputName.trim()) return;
    await FileSystem.makeDirectoryAsync(currentPath + inputName.trim());
    setModalVisible(false);
    setInputName('');
    loadDirectory(currentPath);
  };

  const createFile = async () => {
    if (!inputName.trim()) return;
    const name = inputName.trim().endsWith('.txt') ? inputName.trim() : inputName.trim() + '.txt';
    await FileSystem.writeAsStringAsync(currentPath + name, inputContent);
    setModalVisible(false);
    setInputName('');
    setInputContent('');
    loadDirectory(currentPath);
  };

  const deleteItem = (item) => {
    Alert.alert('Видалити', `Видалити "${item.name}"?`, [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Видалити', style: 'destructive', onPress: async () => {
        await FileSystem.deleteAsync(item.uri, { idempotent: true });
        loadDirectory(currentPath);
      }},
    ]);
  };

  const relativePath = currentPath && ROOT ? currentPath.replace(ROOT, '') || '/' : '/';

  return (
    <View style={styles.container}>
      <StorageStats />

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Ionicons name="folder-open" size={16} color="#007AFF" />
        <Text style={styles.breadcrumbText} numberOfLines={1}>/{relativePath}</Text>
      </View>

      {/* Toolbar */}
      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.toolBtn} onPress={goUp} disabled={currentPath === ROOT}>
          <Ionicons name="arrow-up" size={20} color={currentPath === ROOT ? '#ccc' : '#007AFF'} />
          <Text style={[styles.toolLabel, currentPath === ROOT && { color: '#ccc' }]}>Вгору</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => { setModalType('folder'); setModalVisible(true); }}>
          <Ionicons name="folder-open" size={20} color="#FF9500" />
          <Text style={styles.toolLabel}>Папка</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => { setModalType('file'); setModalVisible(true); }}>
          <Ionicons name="document-text" size={20} color="#34C759" />
          <Text style={styles.toolLabel}>Файл</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn} onPress={() => loadDirectory(currentPath)}>
          <Ionicons name="refresh" size={20} color="#007AFF" />
          <Text style={styles.toolLabel}>Оновити</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ margin: 20 }} color="#007AFF" /> : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.uri}
          ListEmptyComponent={<Text style={styles.empty}>Папка порожня</Text>}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => openItem(item)}>
              <Ionicons
                name={item.isDirectory ? 'folder' : 'document-text-outline'}
                size={28}
                color={item.isDirectory ? '#FF9500' : '#007AFF'}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                {!item.isDirectory && (
                  <Text style={styles.itemMeta}>
                    {item.size ? `${(item.size / 1024).toFixed(1)} KB` : '0 KB'}
                  </Text>
                )}
              </View>
              <View style={styles.itemActions}>
                {!item.isDirectory && (
                  <TouchableOpacity onPress={() => navigation.navigate('FileInfo', { uri: item.uri, name: item.name })}>
                    <Ionicons name="information-circle-outline" size={22} color="#888" />
                  </TouchableOpacity>
                )}
                <TouchableOpacity onPress={() => deleteItem(item)}>
                  <Ionicons name="trash-outline" size={22} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}

      {/* Create Modal */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>
              {modalType === 'folder' ? '📁 Нова папка' : '📄 Новий файл'}
            </Text>
            <TextInput
              style={styles.input}
              placeholder={modalType === 'folder' ? 'Назва папки' : 'Назва файлу (.txt)'}
              value={inputName}
              onChangeText={setInputName}
            />
            {modalType === 'file' && (
              <TextInput
                style={[styles.input, styles.inputMulti]}
                placeholder="Початковий вміст файлу..."
                value={inputContent}
                onChangeText={setInputContent}
                multiline
              />
            )}
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => { setModalVisible(false); setInputName(''); setInputContent(''); }}>
                <Text style={styles.btnCancelText}>Скасувати</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnCreate} onPress={modalType === 'folder' ? createFolder : createFile}>
                <Text style={styles.btnCreateText}>Створити</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  breadcrumb: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10,
    borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  breadcrumbText: { fontSize: 13, color: '#555', flex: 1 },
  toolbar: {
    flexDirection: 'row', backgroundColor: '#fff',
    borderBottomWidth: 1, borderBottomColor: '#eee', paddingVertical: 8,
  },
  toolBtn: { flex: 1, alignItems: 'center', gap: 2 },
  toolLabel: { fontSize: 11, color: '#007AFF' },
  item: {
    flexDirection: 'row', alignItems: 'center', padding: 14,
    backgroundColor: '#fff', gap: 12,
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15 },
  itemMeta: { fontSize: 11, color: '#999', marginTop: 2 },
  itemActions: { flexDirection: 'row', gap: 10 },
  separator: { height: 1, backgroundColor: '#f0f0f0' },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 40, fontSize: 15 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, marginBottom: 12, fontSize: 14 },
  inputMulti: { height: 100, textAlignVertical: 'top' },
  modalBtns: { flexDirection: 'row', gap: 12, marginTop: 4 },
  btnCancel: { flex: 1, padding: 14, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', alignItems: 'center' },
  btnCancelText: { color: '#555', fontWeight: '600' },
  btnCreate: { flex: 1, padding: 14, borderRadius: 10, backgroundColor: '#007AFF', alignItems: 'center' },
  btnCreateText: { color: '#fff', fontWeight: '600' },
});

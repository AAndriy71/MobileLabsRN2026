# Лабораторна робота №4 / Lab 4

> 🇺🇦 [Українська](#ukrainian) | 🇬🇧 [English](#english)

---

## 🇺🇦 Українська <a name="ukrainian"></a>

**Тема:** Робота з файловою системою в React Native з використанням бібліотеки `expo-file-system`.

**Мета:** Опанувати механізми роботи з локальною файловою системою мобільного пристрою, закріпити навички реалізації базових операцій над файлами й папками, організації файлової навігації та аналізу стану файлової системи.

**Студент:** Антонюк Андрій  
**Група:** ЗІПЗ 22-1

---

### Реалізований функціонал

#### 1. Навігація по файловій системі
- Breadcrumb-рядок із поточним шляхом у заголовку
- Список файлів і папок поточної директорії (`FlatList`)
- Перехід у вкладені папки (тап по папці)
- Кнопка «Назад» для повернення на рівень вище

#### 2. Створення
- Нова папка з введеною назвою (модальне вікно + `TextInput`)
- Новий `.txt` файл із введеним іменем та початковим вмістом

#### 3. Читання
- Відкриття `.txt` файлів для перегляду вмісту

#### 4. Редагування
- Редактор текстових файлів
- Збереження змін через `writeAsStringAsync`

#### 5. Видалення
- Видалення файлу або папки (`deleteAsync`)
- Підтвердження через `Alert.alert` перед видаленням

#### 6. Деталі файлу
- Назва та тип (за розширенням)
- Розмір (байти / КБ / МБ)
- Дата останньої модифікації (`modificationTime`)

#### 7. Статистика пам'яті (головний екран)
- Загальна ємність пристрою
- Вільний простір
- Зайнятий простір
- Візуальний прогрес-бар заповненості

---

### Структура проєкту

```
lab4/
├── App.js
├── screens/
│   ├── FileManagerScreen.js   ← головний екран + статистика
│   ├── FileViewerScreen.js    ← перегляд / редагування .txt
│   └── FileInfoScreen.js      ← деталі файлу
├── components/
│   ├── FileItem.js            ← елемент списку
│   ├── StorageStats.js        ← статистика пам'яті
│   └── CreateModal.js         ← модальне вікно створення
└── utils/
    └── fileHelpers.js
```

---

### Інструкція із запуску

**Вимоги:** Node.js ≥ 18, Expo Go або Android-емулятор.

```bash
cd lab4
npm install
npx expo start
```

> `expo-file-system` входить до Expo SDK і не потребує окремого встановлення.  
> Статистика пам'яті доступна лише на реальному пристрої або емуляторі (не у браузері).

---

### Основні API

| Метод | Призначення |
|-------|-------------|
| `readDirectoryAsync(uri)` | Список файлів у директорії |
| `makeDirectoryAsync(uri)` | Створення папки |
| `writeAsStringAsync(uri, content)` | Запис / створення файлу |
| `readAsStringAsync(uri)` | Читання вмісту файлу |
| `deleteAsync(uri)` | Видалення файлу або папки |
| `getInfoAsync(uri)` | Метадані (розмір, дата) |
| `getFreeDiskStorageAsync()` | Вільний простір |
| `getTotalDiskCapacityAsync()` | Загальна ємність пристрою |

---

### Скріншоти

> _(додайте скріншоти після виконання)_

| Головний екран | Список файлів | Редактор | Деталі файлу |
|:---:|:---:|:---:|:---:|
| ![main](./screenshots/main.png) | ![files](./screenshots/files.png) | ![editor](./screenshots/editor.png) | ![info](./screenshots/info.png) |

---

## 🇬🇧 English <a name="english"></a>

**Topic:** Working with the file system in React Native using the `expo-file-system` library.

**Goal:** Master local file system operations on a mobile device: file and folder CRUD, directory navigation, and storage statistics.

**Student:** Antoniuk Andrii  
**Group:** ZIPZ 22-1

---

### Implemented Features

#### 1. File System Navigation
- Breadcrumb path displayed in the header
- Current directory contents rendered with `FlatList`
- Tap a folder to navigate into it
- Back button to go up one level

#### 2. Create
- New folder with a custom name (modal + `TextInput`)
- New `.txt` file with a custom name and initial content

#### 3. Read
- Open `.txt` files to view their content

#### 4. Edit
- In-app text file editor
- Save changes with `writeAsStringAsync`

#### 5. Delete
- Delete files or folders (`deleteAsync`)
- Confirmation dialog via `Alert.alert`

#### 6. File Details
- Name and type (by extension)
- Size (bytes / KB / MB)
- Last modified date (`modificationTime`)

#### 7. Storage Statistics (main screen)
- Total device capacity
- Free space
- Used space
- Visual fill progress bar

---

### Project Structure

```
lab4/
├── App.js
├── screens/
│   ├── FileManagerScreen.js   ← main screen + storage stats
│   ├── FileViewerScreen.js    ← view / edit .txt files
│   └── FileInfoScreen.js      ← file details
├── components/
│   ├── FileItem.js            ← list item component
│   ├── StorageStats.js        ← storage statistics
│   └── CreateModal.js         ← creation modal
└── utils/
    └── fileHelpers.js
```

---

### How to Run

**Requirements:** Node.js ≥ 18, Expo Go or Android emulator.

```bash
cd lab4
npm install
npx expo start
```

> `expo-file-system` is bundled with the Expo SDK — no separate install needed.  
> Storage statistics require a real device or emulator (not supported in browser).

---

### Key API Methods

| Method | Purpose |
|--------|---------|
| `readDirectoryAsync(uri)` | List files in a directory |
| `makeDirectoryAsync(uri)` | Create a new folder |
| `writeAsStringAsync(uri, content)` | Write / create a file |
| `readAsStringAsync(uri)` | Read file content |
| `deleteAsync(uri)` | Delete a file or folder |
| `getInfoAsync(uri)` | Get metadata (size, date) |
| `getFreeDiskStorageAsync()` | Get available storage |
| `getTotalDiskCapacityAsync()` | Get total device capacity |

---

### Screenshots

> _(add screenshots after completing the lab)_

| Main Screen | File List | Editor | File Details |
|:---:|:---:|:---:|:---:|
| ![main](./screenshots/main.png) | ![files](./screenshots/files.png) | ![editor](./screenshots/editor.png) | ![info](./screenshots/info.png) |

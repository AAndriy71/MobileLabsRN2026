# Лабораторна робота №2 / Lab 2

> 🇺🇦 [Українська](#ukrainian) | 🇬🇧 [English](#english)

---

## 🇺🇦 Українська <a name="ukrainian"></a>

**Тема:** Побудова вкладеної навігації та оптимізація відображення великих списків у React Native із використанням компонентів FlatList та SectionList.

**Студент:** Антонюк Андрій  
**Група:** ЗІПЗ 22-1

---

### Реалізований функціонал

**Навігація**
- Drawer Navigator із кастомним меню (аватар, ПІБ, група, пункти меню)
- Stack Navigator (вкладений у Drawer): MainScreen → DetailsScreen
- Передача параметрів між екранами
- Динамічний заголовок екрану деталей
- Усунення подвійного header-а

**Список новин — FlatList**
- Pull-to-Refresh (`refreshing` + `onRefresh` + `setTimeout`)
- Infinite Scroll (`onEndReached` + `onEndReachedThreshold`)
- `ListHeaderComponent`, `ListFooterComponent`, `ItemSeparatorComponent`
- Параметри оптимізації: `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`

**Екран контактів — SectionList**
- Групування контактів за секціями
- `renderSectionHeader`, `renderItem`, `keyExtractor`, `ItemSeparatorComponent`

---

### Структура проєкту

```
lab2/
├── App.js
├── navigation/
│   └── AppNavigator.js
├── screens/
│   ├── MainScreen.js
│   ├── DetailsScreen.js
│   └── ContactsScreen.js
├── components/
│   └── CustomDrawer.js
└── data/
    └── mockData.js
```

---

### Інструкція із запуску

```bash
cd lab2
npm install
npx expo start
```

---

### Висновки (контрольні питання)

**1. Чим відрізняється FlatList від ScrollView?**
`ScrollView` рендерить усі дочірні елементи одразу — при великій кількості даних це перевантажує пам'ять. `FlatList` використовує віртуалізацію: рендерить лише видимі елементи, невидимі — видаляє, що суттєво підвищує продуктивність.

**2. Що таке віртуалізація списків?**
Механізм, за якого в пам'яті утримуються лише елементи у видимій зоні екрана (плюс невеликий буфер). При прокрутці елементи за межами видимості демонтуються, нові — монтуються. Це зменшує споживання пам'яті і підвищує плавність.

**3. Як здійснюється передача параметрів між екранами?**
Через другий аргумент `navigate`: `navigation.navigate('Details', { id: item.id, title: item.title })`. Отримання: `route.params.title`.

**4. Що таке вкладена навігація?**
Архітектурний підхід, коли один навігатор містить інший. Наприклад: Drawer → Stack → екрани. Дозволяє будувати складні багаторівневі інтерфейси.

**5. У яких випадках застосовується SectionList?**
Коли дані природно поділяються на групи: контакти за літерою, товари за категорією, повідомлення за датою. `SectionList` має вбудовану підтримку `renderSectionHeader` і оптимізований рендеринг секцій.

---

### Скріншоти

> _(додайте скріншоти після виконання)_

| Список новин | Деталі новини | Контакти | Drawer-меню |
|:---:|:---:|:---:|:---:|
| ![news](./screenshots/news.png) | ![details](./screenshots/details.png) | ![contacts](./screenshots/contacts.png) | ![drawer](./screenshots/drawer.png) |

---

## 🇬🇧 English <a name="english"></a>

**Topic:** Building nested navigation and optimizing large list rendering in React Native using FlatList and SectionList.

**Student:** Antoniuk Andrii  
**Group:** ZIPZ 22-1

---

### Implemented Features

**Navigation**
- Drawer Navigator with custom drawer content (avatar, name, group, menu items)
- Stack Navigator (nested inside Drawer): MainScreen → DetailsScreen
- Parameter passing between screens
- Dynamic detail screen title
- Eliminated duplicate header issue

**News List — FlatList**
- Pull-to-Refresh (`refreshing` + `onRefresh` + `setTimeout`)
- Infinite Scroll (`onEndReached` + `onEndReachedThreshold`)
- `ListHeaderComponent`, `ListFooterComponent`, `ItemSeparatorComponent`
- Optimization props: `initialNumToRender`, `maxToRenderPerBatch`, `windowSize`

**Contacts Screen — SectionList**
- Contacts grouped into sections
- `renderSectionHeader`, `renderItem`, `keyExtractor`, `ItemSeparatorComponent`

---

### Project Structure

```
lab2/
├── App.js
├── navigation/
│   └── AppNavigator.js
├── screens/
│   ├── MainScreen.js
│   ├── DetailsScreen.js
│   └── ContactsScreen.js
├── components/
│   └── CustomDrawer.js
└── data/
    └── mockData.js
```

---

### How to Run

```bash
cd lab2
npm install
npx expo start
```

---

### Conclusions (Review Questions)

**1. What is the difference between FlatList and ScrollView?**
`ScrollView` renders all children at once, which is memory-intensive for large datasets. `FlatList` uses virtualization — only visible items are rendered; off-screen items are unmounted, greatly improving performance.

**2. What is list virtualization?**
A mechanism that keeps only the items visible on screen (plus a small buffer) in memory. As the user scrolls, off-screen components are unmounted and new ones are mounted — reducing memory usage and improving scroll smoothness.

**3. How are parameters passed between screens?**
Via the second argument of `navigate`: `navigation.navigate('Details', { id: item.id, title: item.title })`. Received via `route.params.title`.

**4. What is nested navigation?**
An architectural pattern where one navigator contains another (e.g., Drawer → Stack → Screens). Enables complex, multi-level UI flows.

**5. When should SectionList be used?**
When data is naturally grouped: contacts by first letter, products by category, messages by date. `SectionList` has built-in support for `renderSectionHeader` and optimized section rendering.

---

### Screenshots

> _(add screenshots after completing the lab)_

| News List | News Details | Contacts | Drawer Menu |
|:---:|:---:|:---:|:---:|
| ![news](./screenshots/news.png) | ![details](./screenshots/details.png) | ![contacts](./screenshots/contacts.png) | ![drawer](./screenshots/drawer.png) |

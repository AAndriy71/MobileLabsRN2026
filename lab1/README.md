# Лабораторна робота №1 / Lab 1

> 🇺🇦 [Українська](#ukrainian) | 🇬🇧 [English](#english)

---

## 🇺🇦 Українська <a name="ukrainian"></a>

**Тема:** Використання Expo для створення найпростішого додатку React Native. Знайомство з основними компонентами.

**Мета:** Навчитися створювати та налаштовувати проєкт у середовищі Expo, ознайомитися зі структурою React Native застосунку та опанувати навички роботи з базовими компонентами.

**Студент:** Антонюк Андрій  
**Група:** ЗІПЗ 22-1

---

### Реалізований функціонал

- Три екрани з навігацією (Material Top Tabs):
  - **Головна** — список новин із заголовком, датою та коротким текстом
  - **Фотогалерея** — сітка зображень у 2 колонки
  - **Профіль** — форма реєстрації (email, пароль, прізвище, ім'я)
- Header із логотипом та назвою застосунку `FirstMobileApp`
- Footer із підписом студента
- Стилізація через `StyleSheet` React Native

---

### Інструкція із запуску

**Вимоги:** Node.js ≥ 18, Expo Go на пристрої або Android Studio з AVD.

```bash
cd lab1
npm install
npx expo start
```

### Способи запуску

| Спосіб | Команда / Дія | Призначення | Особливості |
|--------|--------------|-------------|-------------|
| **Expo Go (фізичний пристрій)** | Сканувати QR-код | Швидке тестування на реальному пристрої | Пристрій і ПК у одній Wi-Fi мережі |
| **Tunnel** | `npx expo start --tunnel` | Тестування через різні мережі | Повільніший старт, не потребує спільної мережі |
| **Android-емулятор** | Натиснути `a` | Тестування без фізичного пристрою | Потрібен Android Studio + налаштований AVD |
| **Web** | Натиснути `w` | Швидкий перегляд у браузері | Не всі RN-компоненти підтримуються |
| **Expo Snack (онлайн)** | [snack.expo.dev](https://snack.expo.dev) | Без локального встановлення | Обмежені можливості |

---

### Скріншоти

> _(додайте скріншоти після виконання)_

| Головна (новини) | Фотогалерея | Профіль (реєстрація) |
|:---:|:---:|:---:|
| ![home](./screenshots/home.png) | ![gallery](./screenshots/gallery.png) | ![profile](./screenshots/profile.png) |

---

### Використані технології

- React Native (Expo Blank template)
- `@react-navigation/native`
- `@react-navigation/material-top-tabs`
- `react-native-pager-view`
- `@expo/vector-icons`

---

## 🇬🇧 English <a name="english"></a>

**Topic:** Using Expo to create a basic React Native application. Introduction to core components.

**Goal:** Learn to create and configure an Expo project, understand the React Native app structure, and practice working with basic components.

**Student:** Antoniuk Andrii  
**Group:** ZIPZ 22-1

---

### Implemented Features

- Three screens with navigation (Material Top Tabs):
  - **Home** — news list with title, date, and short description
  - **Gallery** — 2-column image grid
  - **Profile** — registration form (email, password, last name, first name)
- Header with logo and app title `FirstMobileApp`
- Footer with student name
- Styling via React Native `StyleSheet`

---

### How to Run

**Requirements:** Node.js ≥ 18, Expo Go app on device or Android Studio with AVD.

```bash
cd lab1
npm install
npx expo start
```

### Launch Methods

| Method | Command / Action | Purpose | Notes |
|--------|-----------------|---------|-------|
| **Expo Go (physical device)** | Scan QR code | Fast testing on real device | Device & PC must share the same Wi-Fi |
| **Tunnel** | `npx expo start --tunnel` | Testing across different networks | Slower start, no shared network needed |
| **Android Emulator** | Press `a` | Testing without a physical device | Requires Android Studio + configured AVD |
| **Web** | Press `w` | Quick browser preview | Not all RN components are supported |
| **Expo Snack (online)** | [snack.expo.dev](https://snack.expo.dev) | No local installation needed | Limited package support |

---

### Screenshots

> _(add screenshots after completing the lab)_

| Home (News) | Gallery | Profile (Registration) |
|:---:|:---:|:---:|
| ![home](./screenshots/home.png) | ![gallery](./screenshots/gallery.png) | ![profile](./screenshots/profile.png) |

---

### Technologies Used

- React Native (Expo Blank template)
- `@react-navigation/native`
- `@react-navigation/material-top-tabs`
- `react-native-pager-view`
- `@expo/vector-icons`

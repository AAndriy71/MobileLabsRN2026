# Лабораторна робота №3 / Lab 3

> 🇺🇦 [Українська](#ukrainian) | 🇬🇧 [English](#english)

---

## 🇺🇦 Українська <a name="ukrainian"></a>

**Тема:** Використання кастомних жестів у React Native та стилізація інтерфейсу мобільного застосунку.

**Мета:** Навчитися працювати з жестами користувача, реалізувати взаємодію через різні типи жестів та застосувати сучасні підходи стилізації у React Native.

**Студент:** Антонюк Андрій  
**Група:** ЗІПЗ 22-1

---

### Реалізований функціонал

#### Головний екран — Гра-клікер

Лічильник очок із інтерактивним об'єктом, що підтримує 6 типів жестів:

| Жест | Обробник | Нагорода |
|------|----------|----------|
| Одинарний тап | `TapGestureHandler` | +1 очко |
| Подвійний тап | `TapGestureHandler` (numberOfTaps: 2) | +2 очки |
| Довге натискання (3 сек) | `LongPressGestureHandler` | +5 очок |
| Перетягування | `PanGestureHandler` | переміщення об'єкта |
| Свайп вправо / вліво | `FlingGestureHandler` | +1…+10 випадкових очок |
| Масштабування | `PinchGestureHandler` | +3 очки |

#### Екран завдань (Challenges)

9 завдань із відстеженням прогресу:
- Зробити 10 кліків
- Подвійний клік 5 разів
- Утримати об'єкт 3 секунди
- Перетягнути об'єкт
- Свайп вправо та вліво
- Змінити розмір об'єкта (pinch)
- Набрати 100 очок
- _(власне завдання)_

#### Екран налаштувань
- Перемикання світлої / темної теми

#### Навігація
- `@react-navigation/bottom-tabs`

#### Стилізація
- NativeWind (Tailwind-подібний підхід) або Styled Components
- Підтримка світлої та темної теми

---

### Інструкція із запуску

```bash
cd lab3
npm install
npx expo start
```

> Якщо використовується NativeWind — переконайтесь, що `babel.config.js` містить плагін `nativewind/babel`.

---

### Висновки

У ході виконання лабораторної роботи опановано роботу з `react-native-gesture-handler`. Реалізовано шість типів жестів:

- **TapGestureHandler** — розрізняє одинарне/подвійне натискання через `numberOfTaps`.
- **LongPressGestureHandler** — реагує після порогу часу (`minDurationMs`).
- **PanGestureHandler** — відстежує зміщення пальця, переміщує елемент через `Animated.ValueXY`.
- **FlingGestureHandler** — ловить швидкий свайп у заданому напрямку (`direction`).
- **PinchGestureHandler** — надає коефіцієнт масштабування (`scale`) для анімації розміру.

Стилізація з NativeWind значно скорочує boilerplate; темна тема реалізується через `useColorScheme` або контекст React.

---

### Скріншоти

> _(додайте скріншоти після виконання)_

| Клікер (світла тема) | Клікер (темна тема) | Завдання | Налаштування |
|:---:|:---:|:---:|:---:|
| ![light](./screenshots/clicker_light.png) | ![dark](./screenshots/clicker_dark.png) | ![challenges](./screenshots/challenges.png) | ![settings](./screenshots/settings.png) |

---

### Використані бібліотеки

- `react-native-gesture-handler`
- `react-native-reanimated`
- `nativewind` / `styled-components/native`
- `@react-navigation/native`
- `@react-navigation/bottom-tabs`

---

## 🇬🇧 English <a name="english"></a>

**Topic:** Using custom gestures in React Native and styling the mobile app UI.

**Goal:** Learn to work with user gestures, implement various gesture types, and apply modern styling approaches in React Native.

**Student:** Antoniuk Andrii  
**Group:** ZIPZ 22-1

---

### Implemented Features

#### Main Screen — Clicker Game

Score counter with an interactive object supporting 6 gesture types:

| Gesture | Handler | Reward |
|---------|---------|--------|
| Single tap | `TapGestureHandler` | +1 point |
| Double tap | `TapGestureHandler` (numberOfTaps: 2) | +2 points |
| Long press (3 sec) | `LongPressGestureHandler` | +5 points |
| Drag | `PanGestureHandler` | moves the object |
| Swipe right / left | `FlingGestureHandler` | +1…+10 random points |
| Pinch to resize | `PinchGestureHandler` | +3 points |

#### Challenges Screen

9 challenges with progress tracking:
- Tap 10 times
- Double-tap 5 times
- Long press for 3 seconds
- Drag the object
- Swipe right & left
- Resize the object (pinch)
- Reach 100 points
- _(custom challenge)_

#### Settings Screen
- Light / dark theme toggle

#### Navigation
- `@react-navigation/bottom-tabs`

#### Styling
- NativeWind (Tailwind-like approach) or Styled Components
- Light and dark theme support

---

### How to Run

```bash
cd lab3
npm install
npx expo start
```

> If using NativeWind — make sure `babel.config.js` includes the `nativewind/babel` plugin.

---

### Conclusions

This lab covered `react-native-gesture-handler` in depth. Six gesture types were implemented:

- **TapGestureHandler** — distinguishes single/double taps via `numberOfTaps`.
- **LongPressGestureHandler** — activates after a time threshold (`minDurationMs`).
- **PanGestureHandler** — tracks finger displacement; moves elements via `Animated.ValueXY`.
- **FlingGestureHandler** — catches fast swipes in a given `direction`.
- **PinchGestureHandler** — provides a `scale` factor for element size animation.

NativeWind significantly reduces styling boilerplate; dark theme is handled via `useColorScheme` or React Context.

---

### Screenshots

> _(add screenshots after completing the lab)_

| Clicker (light) | Clicker (dark) | Challenges | Settings |
|:---:|:---:|:---:|:---:|
| ![light](./screenshots/clicker_light.png) | ![dark](./screenshots/clicker_dark.png) | ![challenges](./screenshots/challenges.png) | ![settings](./screenshots/settings.png) |

---

### Libraries Used

- `react-native-gesture-handler`
- `react-native-reanimated`
- `nativewind` / `styled-components/native`
- `@react-navigation/native`
- `@react-navigation/bottom-tabs`

import { createContext, useContext, useState } from 'react';

const GameContext = createContext();

export const initialChallenges = [
  { id: '1', title: 'Зробити 10 кліків', description: 'Натисни на об\'єкт 10 разів', target: 10, progress: 0, type: 'taps' },
  { id: '2', title: 'Подвійний клік 5 разів', description: 'Виконай 5 подвійних кліків', target: 5, progress: 0, type: 'doubleTaps' },
  { id: '3', title: 'Утримати 3 секунди', description: 'Утримуй об\'єкт 3 секунди', target: 1, progress: 0, type: 'longPress' },
  { id: '4', title: 'Перетягнути об\'єкт', description: 'Перемісти об\'єкт по екрану', target: 1, progress: 0, type: 'pan' },
  { id: '5', title: 'Свайп вправо', description: 'Зроби швидкий свайп вправо', target: 1, progress: 0, type: 'flingRight' },
  { id: '6', title: 'Свайп вліво', description: 'Зроби швидкий свайп вліво', target: 1, progress: 0, type: 'flingLeft' },
  { id: '7', title: 'Змінити розмір', description: 'Використай pinch-жест', target: 1, progress: 0, type: 'pinch' },
  { id: '8', title: 'Набрати 100 очок', description: 'Набери загалом 100 очок', target: 100, progress: 0, type: 'score' },
  { id: '9', title: 'Бонусний виклик', description: 'Набери 50 очок подвійними кліками', target: 50, progress: 0, type: 'doubleScore' },
];

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [challenges, setChallenges] = useState(initialChallenges);
  const [darkMode, setDarkMode] = useState(false);

  const updateChallenge = (type, amount = 1) => {
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.type === type && c.progress < c.target) {
          return { ...c, progress: Math.min(c.progress + amount, c.target) };
        }
        return c;
      })
    );
  };

  const addScore = (points, type) => {
    setScore((s) => {
      const newScore = s + points;
      setChallenges((prev) =>
        prev.map((c) => {
          if (c.type === 'score') return { ...c, progress: Math.min(newScore, c.target) };
          if (c.type === 'doubleScore' && type === 'double')
            return { ...c, progress: Math.min(c.progress + points, c.target) };
          return c;
        })
      );
      return newScore;
    });
  };

  return (
    <GameContext.Provider value={{ score, addScore, challenges, updateChallenge, darkMode, setDarkMode }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);

export const generateNews = (start = 1, count = 10) =>
  Array.from({ length: count }, (_, i) => ({
    id: String(start + i),
    title: `Новина #${start + i}`,
    description: `Короткий опис новини номер ${start + i}. Натисніть для детального перегляду.`,
    image: `https://picsum.photos/seed/${start + i}/80/80`,
    date: `${String(start + i).padStart(2, '0')}.05.2026`,
  }));

export const contacts = [
  {
    title: 'Викладачі',
    data: [
      { id: '1', name: 'Іванченко Олег Петрович', phone: '+380 50 111 22 33' },
      { id: '2', name: 'Коваль Марина Василівна', phone: '+380 67 222 33 44' },
      { id: '3', name: 'Мельник Сергій Іванович', phone: '+380 73 333 44 55' },
    ],
  },
  {
    title: 'Одногрупники',
    data: [
      { id: '4', name: 'Антонюк Андрій', phone: '+380 50 444 55 66' },
      { id: '5', name: 'Бондаренко Олена', phone: '+380 67 555 66 77' },
      { id: '6', name: 'Гриценко Василь', phone: '+380 73 666 77 88' },
      { id: '7', name: 'Дем\'яненко Ірина', phone: '+380 50 777 88 99' },
    ],
  },
  {
    title: 'Адміністрація',
    data: [
      { id: '8', name: 'Деканат ФІКТ', phone: '+380 412 24 11 00' },
      { id: '9', name: 'Бібліотека', phone: '+380 412 24 11 01' },
    ],
  },
];

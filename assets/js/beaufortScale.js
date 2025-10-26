export const beaufortScale = [
  { max: 1, level: 0, desc: 'Штиль', color: '#d0f0ff' },
  { max: 5, level: 1, desc: 'Легкий вітер', color: '#a8f0a0' },
  { max: 11, level: 2, desc: 'Слабкий', color: '#ccf0a8' },
  { max: 19, level: 3, desc: 'Помірний', color: '#f0e080' },
  { max: 28, level: 4, desc: 'Свіжий', color: '#f0c060' },
  { max: 38, level: 5, desc: 'Міцний', color: '#f08060' },
  { max: 49, level: 6, desc: 'Сильний', color: '#f05050' },
  { max: 61, level: 7, desc: 'Штормовий', color: '#d03030' },
  { max: 74, level: 8, desc: 'Сильний шторм', color: '#b02020' },
  { max: 88, level: 9, desc: 'Жорсткий шторм', color: '#901010' },
  { max: 102, level: 10, desc: 'Ураганний', color: '#700000' },
];

// функція, яка знаходить колір і рівень за швидкістю
export function getBeaufortLevel(speed) {
  return beaufortScale.find(b => speed <= b.max) || beaufortScale.at(-1);
}
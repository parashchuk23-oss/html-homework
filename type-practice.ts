// Завдання 3. TypeScript: виправлено типи значень без зміни опису User.
type User = {
  id: number;
  name: string;
  age: number;
  isActive: boolean;
};

const user: User = {
  id: 101,       // number, а не "101"
  name: "Олена", // string
  age: 20,       // number, а не "20"
  isActive: true // boolean, а не "yes"
};

// Використовуємо змінну для демонстрації перевіреної структури.
console.log(user);

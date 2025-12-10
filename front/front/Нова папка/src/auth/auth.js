export const mockUsers = [
  { username: 'vika', password: 'vika', name: 'Вікторія', role: 'user' },
  { username: 'Vika', password: 'Vika', name: 'Вікторія', role: 'admin' },
];

export function authenticate(username, password) {
  const u = mockUsers.find((x) => x.username === username && x.password === password);
  if (!u) return null;
  const { password: _p, ...rest } = u;
  return rest;
}

// опціонально: простий реєстратор для мокапу
export function registerMock(username, password, name, role = 'user') {
  if (mockUsers.find((x) => x.username === username)) {
    throw new Error('Користувач з таким username вже існує');
  }
  const nu = { username, password, name, role };
  mockUsers.push(nu);
  const { password: _p, ...rest } = nu;
  return rest;
}
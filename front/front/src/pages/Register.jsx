import React, { useState } from 'react';
import { registerMock } from '../auth/auth';
import { useNavigate } from 'react-router-dom';

export default function Register({ onRegister }) {
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!username.trim()) return alert('Введіть логін');
    if (!name.trim()) return alert('Введіть імʼя');
    if (!password) return alert('Введіть пароль');
    try {
      const user = registerMock(username.trim(), password, name.trim(), 'user');
      onRegister(user);
      navigate('/');
    } catch (err) {
      alert(err.message || 'Помилка реєстрації (мок)');
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Реєстрація</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 8 }}>
          <label>Логін</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Ім'я</label>
          <input value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <button className="btn primary" type="submit">Зареєструватись</button>
      </form>
    </div>
  );
}
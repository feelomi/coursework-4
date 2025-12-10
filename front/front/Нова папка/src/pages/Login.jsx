import React, { useState } from 'react';
import { authenticate } from '../auth/auth';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return alert('Введіть логін і пароль');
    const user = authenticate(username.trim(), password);
    if (!user) return alert('Неправильний логін або пароль');
    onLogin(user); // { name, role, username }
    navigate('/');
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Увійти</h2>
      <form onSubmit={submit}>
        <div style={{ marginBottom: 8 }}>
          <label>Логін</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', padding: 8 }} />
        </div>
        <button className="btn primary" type="submit">Увійти</button>
      </form>
      <div style={{ marginTop: 12, color: '#666' }}>
      </div>
    </div>
  );
}
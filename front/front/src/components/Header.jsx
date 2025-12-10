import React from 'react';

export default function Header({ user, onLogout }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">VF</div>
        <div>
          <h1>VikaFood</h1>
          <div style={{ fontSize: 12, color: 'var(--muted)' }}>Завжди смачно!</div>
        </div>
      </div>

      <div className="header-actions">

        <div>
          {user ? (
            <div className="user-pill">
              <span style={{ fontWeight: 700 }}>{user.name}</span>
              <button className="btn ghost" onClick={onLogout}>Вийти</button>
            </div>
          ) : (
            <div className="user-pill">
              <a href="/login" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 700 }}>Увійти</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
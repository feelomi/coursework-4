import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} FoodDelivery — Все права захищені</div>
      <div className="links">
        <a href="/terms">Умови</a>
        <a href="/privacy">Приватність</a>
        <a href="/contact">Контакти</a>
      </div>
    </footer>
  );
}
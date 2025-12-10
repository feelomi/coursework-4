import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Payment({ orders = [], onUpdateOrder }) {
  const location = useLocation();
  const navigate = useNavigate();
  const orderId = location.state?.orderId;
  const order = orders.find(o => o.id === orderId);

  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);

  if (!order) {
    return (
      <div>
        <h2>Оплата</h2>
        <p>Замовлення не знайдено.</p>
      </div>
    );
  }

  const handlePay = () => {
    setLoading(true);
    // Мок-запит до платіжного шлюзу — симулюємо затримку
    setTimeout(() => {
      // оновлюємо статус замовлення
      onUpdateOrder(orderId, { status: 'Оплачено' });
      setLoading(false);
      alert('Платіж пройшов успішно. Дякуємо!');
      navigate('/orders');
    }, 1200);
  };

  const handleCancel = () => {
    if (!window.confirm('Скасувати замовлення?')) return;
    onUpdateOrder(orderId, { status: 'Скасовано' });
    navigate('/orders');
  };

  return (
    <div>
      <h2>Оплата замовлення #{order.id}</h2>
      <div className="card" style={{ maxWidth: 720, padding: 16, marginTop: 12 }}>
        <div style={{ marginBottom: 8, color: 'var(--muted)' }}>Сума до оплати</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent)' }}>{order.total} грн</div>

        <div style={{ marginTop: 16 }}>
          <div style={{ marginBottom: 8 }}>Оберіть спосіб оплати</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className={`btn ${method === 'card' ? 'primary' : 'ghost'}`} onClick={() => setMethod('card')}>Картка</button>
            <button className={`btn ${method === 'apple' ? 'primary' : 'ghost'}`} onClick={() => setMethod('apple')}>Apple Pay</button>
            <button className={`btn ${method === 'google' ? 'primary' : 'ghost'}`} onClick={() => setMethod('google')}>Google Pay</button>
          </div>
        </div>

        <div style={{ marginTop: 16 }}>
          <div style={{ marginBottom: 8 }}>Деталі замовлення</div>
          <ul>
            {order.items.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
          <button className="btn primary" onClick={handlePay} disabled={loading}>
            {loading ? 'Обробка...' : `Оплатити ${order.total} грн`}
          </button>
          <button className="btn" onClick={handleCancel} style={{ background: '#f3f4f6' }}>
            Скасувати
          </button>
        </div>
      </div>
    </div>
  );
}
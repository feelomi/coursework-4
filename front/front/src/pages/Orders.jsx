import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Orders({ user, orders = [], onCreateOrder, allMenuItems = [] }) {
  const [activeTab, setActiveTab] = useState('history');
  const [newOrderItems, setNewOrderItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState('');
  const navigate = useNavigate();

  const addItemToOrder = () => {
    if (!selectedItem) return alert('Виберіть позицію');
    const item = allMenuItems.find((x) => x.id === selectedItem);
    if (!item) return;
    setNewOrderItems([...newOrderItems, item]);
    setSelectedItem('');
  };

  const removeItemFromOrder = (idx) => setNewOrderItems(newOrderItems.filter((_, i) => i !== idx));

  const submitOrder = () => {
    if (newOrderItems.length === 0) return alert('Додайте позиції до замовлення');

    const total = newOrderItems.reduce((sum, item) => sum + item.price, 0);
    const today = new Date().toISOString().split('T')[0];
    const newOrder = {
      id: orders.length + 1,
      date: today,
      items: newOrderItems.map((x) => x.name),
      total,
      status: 'Очікується оплата', // статус для оплати
    };

    onCreateOrder(newOrder);
    // Переходимо на сторінку оплати, передаємо id замовлення
    navigate('/payment', { state: { orderId: newOrder.id } });
  };

  const totalNewOrder = newOrderItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Замовлення</h2>
      <p>Користувач: {user?.name}</p>

      {/* Таби */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, borderBottom: '2px solid #eee' }}>
        <button
          onClick={() => setActiveTab('history')}
          style={{
            padding: '8px 16px',
            border: 'none',
            background: 'transparent',
            borderBottom: activeTab === 'history' ? '2px solid #ff6b35' : '2px solid transparent',
            cursor: 'pointer',
            fontWeight: activeTab === 'history' ? 600 : 400,
            color: activeTab === 'history' ? '#ff6b35' : '#666',
          }}
        >
          Історія замовлень
        </button>
        <button
          onClick={() => setActiveTab('new')}
          style={{
            padding: '8px 16px',
            border: 'none',
            background: 'transparent',
            borderBottom: activeTab === 'new' ? '2px solid #ff6b35' : '2px solid transparent',
            cursor: 'pointer',
            fontWeight: activeTab === 'new' ? 600 : 400,
            color: activeTab === 'new' ? '#ff6b35' : '#666',
          }}
        >
          Нове замовлення
        </button>
      </div>

      {/* Таб: Історія замовлень */}
      {activeTab === 'history' && (
        <div>
          {orders.length === 0 ? (
            <p style={{ color: '#666' }}>У вас немає замовлень.</p>
          ) : (
            <div>
              {orders.map((order) => (
                <div key={order.id} className="card" style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <h3 style={{ margin: 0 }}>Замовлення #{order.id}</h3>
                    <span style={{ color: '#666', fontSize: 12 }}>{order.date}</span>
                  </div>
                  <p style={{ margin: '4px 0' }}>
                    <strong>Позиції:</strong> {order.items.join(', ')}
                  </p>
                  <p style={{ fontWeight: 'bold', fontSize: 16, color: '#ff6b35', margin: '8px 0 0 0' }}>
                    Сума: {order.total} грн
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Таб: Нове замовлення */}
      {activeTab === 'new' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <h3>Створити нове замовлення</h3>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', marginBottom: 4 }}>Виберіть позицію</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  style={{ flex: 1, padding: 8, borderRadius: 4, border: '1px solid #ddd' }}
                >
                  <option value="">-- Виберіть позицію --</option>
                  {allMenuItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} ({item.price} грн)
                    </option>
                  ))}
                </select>
                <button
                  className="btn primary"
                  onClick={addItemToOrder}
                  style={{ padding: '8px 16px' }}
                  disabled={!selectedItem}
                >
                  Додати
                </button>
              </div>
            </div>

            {/* Список позицій у замовленні */}
            {newOrderItems.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <h4>Позиції у замовленні:</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {newOrderItems.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px',
                        background: '#f7f7f8',
                        marginBottom: 4,
                        borderRadius: 4,
                      }}
                    >
                      <div>
                        <strong>{item.name}</strong> - {item.price} грн
                      </div>
                      <button
                        onClick={() => removeItemFromOrder(idx)}
                        style={{
                          background: '#ff6b35',
                          color: 'white',
                          border: 'none',
                          padding: '4px 8px',
                          borderRadius: 4,
                          cursor: 'pointer',
                        }}
                      >
                        Видалити
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Сума */}
            {newOrderItems.length > 0 && (
              <div style={{ borderTop: '1px solid #eee', paddingTop: 12, marginBottom: 12 }}>
                <p style={{ fontWeight: 'bold', fontSize: 16, color: '#ff6b35' }}>
                  Всього: {totalNewOrder} грн
                </p>
              </div>
            )}

            {/* Кнопка підтвердження */}
            <button
              className="btn primary"
              onClick={submitOrder}
              style={{ width: '100%', padding: 10 }}
              disabled={newOrderItems.length === 0}
            >
              Підтвердити замовлення
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
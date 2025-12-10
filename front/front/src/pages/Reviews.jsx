import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

export default function Reviews({ reviews = [], onAddReview, user }) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  }, [reviews]);

  const submit = (e) => {
    e.preventDefault();
    if (!user) return alert('Будь ласка, увійдіть щоб залишити відгук');
    if (!text.trim()) return alert('Вкажіть текст відгуку');
    const date = new Date().toISOString().split('T')[0];
    onAddReview({ name: user.name, rating: Number(rating), text: text.trim(), date });
    setRating(5);
    setText('');
    alert('Дякуємо за відгук!');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2>Відгуки</h2>
        <div style={{ color: 'var(--muted)' }}>
          Рейтинг: <strong style={{ color: 'var(--accent)' }}>{avgRating}</strong> ({reviews.length})
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16 }}>
        <div>
          {reviews.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>Ще немає відгуків.</p>
          ) : (
            reviews.slice().reverse().map((r) => (
              <div key={r.id} className="card" style={{ padding: 12, marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>{r.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>{r.date}</div>
                </div>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{'★'.repeat(r.rating)}</span>
                  <span style={{ color: '#ddd' }}>{'★'.repeat(5 - r.rating)}</span>
                </div>
                <div style={{ color: '#111' }}>{r.text}</div>
              </div>
            ))
          )}
        </div>

        <aside>
          <div className="card" style={{ padding: 12 }}>
            <h3 style={{ marginTop: 0 }}>Залишити відгук</h3>

            {!user ? (
              <div style={{ padding: 12 }}>
                <p>Щоб залишити відгук, будь ласка, <Link to="/login">увійдіть</Link> в систему.</p>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div style={{ marginBottom: 8 }}>
                  <label style={{ display: 'block', marginBottom: 6 }}>Оцінка</label>
                  <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid var(--border)' }}>
                    <option value={5}>5 — Відмінно</option>
                    <option value={4}>4 — Добре</option>
                    <option value={3}>3 — Нормально</option>
                    <option value={2}>2 — Погано</option>
                    <option value={1}>1 — Дуже погано</option>
                  </select>
                </div>

                <div style={{ marginBottom: 12 }}>
                  <label style={{ display: 'block', marginBottom: 6 }}>Текст відгуку</label>
                  <textarea value={text} onChange={(e) => setText(e.target.value)} rows={5} style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid var(--border)' }} />
                </div>

                <button type="submit" className="btn primary" style={{ width: '100%' }}>Надіслати відгук</button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
import React from 'react';
import { Link } from 'react-router-dom';
import menuData from '../data/menuData';

export default function Home({ user }) {
  const all = Object.keys(menuData).flatMap((k) => menuData[k].items);
  const featured = all.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div>
            <div className="logo" style={{ width: 68, height: 68, borderRadius: 12, fontSize: 22 }}>VF</div>
            <h2 style={{ marginTop: 16, fontSize: 36, lineHeight: 1.05 }}>Ласкаво просимо до VikaFood</h2>
            <p style={{ marginTop: 12, color: 'var(--muted)', maxWidth: 560 }}>
              Смачні страви від локальних кухарів — швидка доставка, свіжі інгредієнти та різноманітне меню на будь-який смак.
            </p>

            <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
              <Link to="/menu" className="btn primary">Переглянути меню</Link>
              {user ? (
                <Link to="/orders" className="btn ghost">Мої замовлення</Link>
              ) : (
                <Link to="/login" className="btn ghost">Увійти щоб замовити</Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'stretch', flexWrap: 'wrap' }}>
          <div className="card" style={{ flex: '1 1 30%', padding: 16 }}>
            <div style={{ fontSize: 28 }}>🚚</div>
            <h3 style={{ marginTop: 8 }}>Швидка доставка</h3>
            <p style={{ color: 'var(--muted)' }}>Доставимо гарячу їжу у зручний для вас час.</p>
          </div>

          <div className="card" style={{ flex: '1 1 30%', padding: 16 }}>
            <div style={{ fontSize: 28 }}>🥗</div>
            <h3 style={{ marginTop: 8 }}>Свіжі інгредієнти</h3>
            <p style={{ color: 'var(--muted)' }}>Підбираємо тільки якісні продукти від надійних постачальників.</p>
          </div>

          <div className="card" style={{ flex: '1 1 30%', padding: 16 }}>
            <div style={{ fontSize: 28 }}>⭐</div>
            <h3 style={{ marginTop: 8 }}>Рейтинг і відгуки</h3>
            <p style={{ color: 'var(--muted)' }}>Оцінюйте страви та допомагайте іншим обирати найкраще.</p>
          </div>
        </div>
      </section>

      {/* Featured dishes */}
      <section style={{ marginTop: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2>Популярні страви</h2>
          <Link to="/menu" className="btn ghost">Більше</Link>
        </div>

        <div className="featured-grid">
          {featured.map((it) => (
            <div key={it.id} className="card" style={{ overflow: 'hidden' }}>
              <img src={it.image} alt={it.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
              <div style={{ padding: 12 }}>
                <div style={{ fontWeight: 700 }}>{it.name}</div>
                <div style={{ marginTop: 8, color: 'var(--accent)', fontWeight: 700 }}>{it.price} грн</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
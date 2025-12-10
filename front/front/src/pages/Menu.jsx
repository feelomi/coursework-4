import React, { useState, useEffect } from 'react';

export default function Menu({ user, menuData = {}, ordersCount = 0 }) {
  const [activeCategory, setActiveCategory] = useState(Object.keys(menuData)[0] || '');
  const [suggested, setSuggested] = useState([]);
  const [lastOrdersCount, setLastOrdersCount] = useState(ordersCount);

  // Get all menu items as a flat array for random selection
  const allItems = Object.values(menuData).flatMap(category => category.items);

  // Function to get random unique items
  const getRandomItems = (count) => {
    const shuffled = [...allItems].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  };

  // Load recommendations from storage
  const loadRecommendations = () => {
    try {
      const storageKey = user ? `user_recommendations_${user.username}` : null;
      if (!storageKey) return [];

      const stored = localStorage.getItem(storageKey);
      const recommendations = stored ? JSON.parse(stored) : [];
      console.log('📁 Loaded recommendations:', recommendations);
      return recommendations;
    } catch (error) {
      console.error('❌ Error loading recommendations:', error);
      return [];
    }
  };

  // Save recommendations to storage
  const saveRecommendations = (recommendations) => {
    try {
      const storageKey = user ? `user_recommendations_${user.username}` : null;
      if (!storageKey) return;

      localStorage.setItem(storageKey, JSON.stringify(recommendations));
      console.log('💾 Saved recommendations:', recommendations);
    } catch (error) {
      console.error('❌ Error saving recommendations:', error);
    }
  };

  // Clear recommendations when user logs in (simulate file clearing)
  useEffect(() => {
    if (user) {
      // Clear previous recommendations on login
      const fileKey = `recommendations_file_${user.username}`;
      localStorage.removeItem(fileKey);
      setSuggested([]);
      setLastOrdersCount(ordersCount);
    }
  }, [user]); // Only when user changes

  // Clear suggested items on page navigation (but keep them in storage)
  useEffect(() => {
    setSuggested([]);
    console.log('Cleared visible recommendations on page navigation');
  }, []); // Empty dependency array - runs only on component mount/unmount

  // Load recommendations on user change only (not on every mount)
  useEffect(() => {
    if (user) {
      setLastOrdersCount(ordersCount);
    }
  }, [user]);

  // Update visible recommendations when orders count changes (for display sync)
  useEffect(() => {
    if (user && ordersCount !== lastOrdersCount) {
      // If recommendations are currently visible, reload them from storage
      // (they might have been updated by the order creation)
      if (suggested.length === 3) {
        const updatedRecommendations = loadRecommendations();
        if (updatedRecommendations.length === 3) {
          setSuggested(updatedRecommendations);
          console.log('🔄 Updated visible recommendations after order change');
        }
      }
      setLastOrdersCount(ordersCount);
    }
  }, [ordersCount, lastOrdersCount, suggested.length, user]);

  const showSuggestion = () => {
    // Always check localStorage first
    let currentSuggestions = loadRecommendations();

    if (currentSuggestions.length === 0) {
      // No recommendations in storage - generate new ones and save
      currentSuggestions = getRandomItems(3);
      saveRecommendations(currentSuggestions);
      console.log('Generated new recommendations:', currentSuggestions);
    } else {
      console.log('Loaded existing recommendations:', currentSuggestions);
    }

    // Show the recommendations (whether loaded or newly generated)
    setSuggested(currentSuggestions);
  };

  const categories = Object.keys(menuData);
  const current = menuData[activeCategory] || { items: [] };

  return (
    <div>
      <h2>Меню</h2>

      {user && (
        <div style={{ margin: '12px 0 20px' }}>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Не знаєте, що обрати?</div>
          <button
            className="btn primary"
            onClick={showSuggestion}
            style={{ padding: '10px 16px', borderRadius: 6, cursor: 'pointer' }}
          >
            Запропонуй мені щось
          </button>

          {suggested.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 12 }}>
              {suggested.map((it) => (
                <div key={it.id} className="card" style={{ overflow: 'hidden' }}>
                  <img src={it.image} alt={it.name} style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                  <div style={{ padding: 10 }}>
                    <div style={{ fontWeight: 600 }}>{it.name}</div>
                    <div style={{ color: '#ff6b35', fontWeight: 700, marginTop: 6 }}>{it.price} грн</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', paddingBottom: 8 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              background: activeCategory === cat ? '#ff6b35' : '#eee',
              color: activeCategory === cat ? 'white' : '#222',
              fontWeight: activeCategory === cat ? 600 : 400,
              whiteSpace: 'nowrap',
            }}
          >
            {menuData[cat].name}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {current.items.map((item) => (
          <div key={item.id} className="card" style={{ overflow: 'hidden' }}>
            <img src={item.image} alt={item.name} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: '8px 8px 0 0' }} />
            <div style={{ padding: 12 }}>
              <h3 style={{ margin: '8px 0' }}>{item.name}</h3>
              <p style={{ fontWeight: 'bold', color: '#ff6b35', fontSize: 18, margin: 0 }}>{item.price} грн</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
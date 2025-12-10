import React, { useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import LeftNav from './components/LeftNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Orders from './pages/Orders';
import Admin from './pages/Admin';
import initialMenuData from './data/menuData';
import './styles.css';

// Helper function to get random items from menu data
const getRandomItems = (menuData, count) => {
  const allItems = Object.values(menuData).flatMap(category => category.items);
  const shuffled = [...allItems].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Function to replace one random recommendation
const replaceRandomRecommendation = (user, menuData) => {
  if (!user) return;

  const storageKey = `user_recommendations_${user.username}`;
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return;

    const recommendations = JSON.parse(stored);
    if (recommendations.length !== 3) return;

    // Replace one random item
    const randomIndex = Math.floor(Math.random() * 3);
    const newItem = getRandomItems(menuData, 1)[0];
    recommendations[randomIndex] = newItem;

    // Save back to storage
    localStorage.setItem(storageKey, JSON.stringify(recommendations));
    console.log('🔄 Replaced recommendation after new order:', recommendations);

  } catch (error) {
    console.error('Error replacing recommendation:', error);
  }
};

export default function App() {
  const [user, setUser] = useState(null);
  const [menuData, setMenuData] = useState(initialMenuData);
  const [orders, setOrders] = useState([
    { id: 1, date: '2025-11-25', items: ['Піца Маргарита (класична)', 'Салат Цезар з куркою'], total: 320 },
    { id: 2, date: '2025-11-26', items: ['Бургер BBQ з беконом', 'Картопля фрі'], total: 260 },
    { id: 3, date: '2025-11-27', items: ['Рол Філадельфія з лососем', 'Макі з тунцем'], total: 430 },
  ]);

  const handleLogin = (payload) => setUser(payload);
  const handleRegister = (payload) => setUser(payload);
  const handleLogout = () => setUser(null);

  const handleCreateOrder = (newOrder) => {
    setOrders([...orders, newOrder]);
    // Replace one random recommendation when order is created
    replaceRandomRecommendation(user, menuData);
  };

  const allMenuItems = useMemo(
    () =>
      Object.keys(menuData).flatMap((catKey) =>
        menuData[catKey].items.map((it) => ({ id: it.id, name: it.name, price: it.price }))
      ),
    [menuData]
  );

  return (
    <div className="app">
      <Header user={user} onLogout={handleLogout} />
      <div className="layout">
        <LeftNav user={user} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onRegister={handleRegister} />} />
            <Route path="/menu" element={<Menu user={user} menuData={menuData} ordersCount={orders.length} />} />
            <Route
              path="/orders"
              element={user ? <Orders user={user} orders={orders} onCreateOrder={handleCreateOrder} allMenuItems={allMenuItems} /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/admin"
              element={user?.role === 'admin' ? <Admin menuData={menuData} setMenuData={setMenuData} /> : <Navigate to="/" replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
}
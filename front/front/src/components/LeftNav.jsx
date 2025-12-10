import React from 'react';
import { NavLink } from 'react-router-dom';

export default function LeftNav({ user }) {
  return (
    <aside className="leftnav">
      <nav>
        <ul>
          <li>
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Головна
            </NavLink>
          </li>
          <li>
            <NavLink to="/menu" className={({ isActive }) => (isActive ? 'active' : '')}>
              Меню
            </NavLink>
          </li>
          <li>
            <NavLink to="/reviews" className={({ isActive }) => (isActive ? 'active' : '')}>
              Відгуки
            </NavLink>
          </li>
          {user && (
            <li>
              <NavLink to="/orders" className={({ isActive }) => (isActive ? 'active' : '')}>
                Замовлення
              </NavLink>
            </li>
          )}
          {user?.role === 'admin' && (
            <li>
              <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
                Адмін
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </aside>
  );
}
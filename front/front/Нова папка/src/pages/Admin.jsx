import React, { useState } from 'react';

export default function Admin({ menuData = {}, setMenuData }) {
  const [catName, setCatName] = useState('');
  const [editingCat, setEditingCat] = useState(null);
  const [itemDraft, setItemDraft] = useState({ name: '', price: '', image: '' });
  const [activeCat, setActiveCat] = useState(Object.keys(menuData)[0] || '');

  const saveCategory = () => {
    if (!catName.trim()) return alert('Назва категорії порожня');
    const key = catName.trim().toLowerCase().replace(/\s+/g, '-');
    if (menuData[key]) return alert('Категорія з такою назвою вже існує');
    setMenuData({ ...menuData, [key]: { name: catName.trim(), items: [] } });
    setCatName('');
  };

  const deleteCategory = (key) => {
    if (!window.confirm('Видалити категорію?')) return;
    const copy = { ...menuData };
    delete copy[key];
    setMenuData(copy);
    setActiveCat(Object.keys(copy)[0] || '');
  };

  const startEditCategory = (key) => {
    setEditingCat(key);
    setCatName(menuData[key].name);
  };

  const saveEditCategory = () => {
    if (!editingCat) return;
    const key = editingCat;
    const copy = { ...menuData };
    copy[key].name = catName.trim() || copy[key].name;
    setMenuData(copy);
    setEditingCat(null);
    setCatName('');
  };

  const addItem = (catKey) => {
    if (!itemDraft.name.trim() || !itemDraft.price) return alert('Заповніть назву і ціну');
    const copy = { ...menuData };
    const id = `${catKey}-${Date.now()}`;
    copy[catKey].items = [...copy[catKey].items, { id, name: itemDraft.name.trim(), price: Number(itemDraft.price), image: itemDraft.image || '' }];
    setMenuData(copy);
    setItemDraft({ name: '', price: '', image: '' });
  };

  const deleteItem = (catKey, id) => {
    if (!window.confirm('Видалити позицію?')) return;
    const copy = { ...menuData };
    copy[catKey].items = copy[catKey].items.filter((it) => it.id !== id);
    setMenuData(copy);
  };

  return (
    <div>
      <h2>Адмін — Керування меню</h2>

      <section style={{ marginBottom: 20 }}>
        <h3>Категорії</h3>
        <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
          <input value={catName} onChange={(e) => setCatName(e.target.value)} placeholder="Нова категорія" />
          {editingCat ? (
            <button className="btn primary" onClick={saveEditCategory}>Зберегти</button>
          ) : (
            <button className="btn primary" onClick={saveCategory}>Додати</button>
          )}
          {editingCat && <button className="btn ghost" onClick={() => { setEditingCat(null); setCatName(''); }}>Скасувати</button>}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.keys(menuData).map((key) => (
            <div key={key} style={{ padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong style={{ cursor: 'pointer' }} onClick={() => setActiveCat(key)}>{menuData[key].name}</strong>
                <button className="btn ghost" onClick={() => startEditCategory(key)}>Редагувати</button>
                <button className="btn" onClick={() => deleteCategory(key)} style={{ background: '#ff6b35', color: 'white' }}>Видалити</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3>Позиції — {menuData[activeCat]?.name || 'виберіть категорію'}</h3>
        {activeCat && (
          <>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input placeholder="Назва позиції" value={itemDraft.name} onChange={(e) => setItemDraft({ ...itemDraft, name: e.target.value })} />
              <input placeholder="Ціна" value={itemDraft.price} onChange={(e) => setItemDraft({ ...itemDraft, price: e.target.value })} />
              <input placeholder="URL картинки (опц.)" value={itemDraft.image} onChange={(e) => setItemDraft({ ...itemDraft, image: e.target.value })} />
              <button className="btn primary" onClick={() => addItem(activeCat)}>Додати позицію</button>
            </div>

            <div style={{ display: 'grid', gap: 8 }}>
              {menuData[activeCat].items.map((it) => (
                <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', padding: 8, border: '1px solid #eee', borderRadius: 6 }}>
                  <div>
                    <div><strong>{it.name}</strong></div>
                    <div style={{ color: '#666' }}>{it.price} грн</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn ghost" onClick={() => {
                      const name = prompt('Нова назва', it.name);
                      if (name == null) return;
                      const price = prompt('Нова ціна', it.price);
                      if (price == null) return;
                      const copy = { ...menuData };
                      copy[activeCat].items = copy[activeCat].items.map(x => x.id === it.id ? { ...x, name: name.trim(), price: Number(price) } : x);
                      setMenuData(copy);
                    }}>Редагувати</button>
                    <button className="btn" onClick={() => deleteItem(activeCat, it.id)} style={{ background: '#ff6b35', color: 'white' }}>Видалити</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
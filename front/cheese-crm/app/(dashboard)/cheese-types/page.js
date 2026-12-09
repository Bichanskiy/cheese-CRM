'use client';

import { useEffect, useState } from 'react';
import { PageHeader } from '@/app/ui/PageHeader';
import { fetchCheeseTypes, updateCheeseType } from '@/util/requests/cheeseTypes';
import { EditCheeseTypeForm } from './components/EditCheeseTypeForm';
import '../../styles/dashboard-common.css';

export default function CheeseTypes() {
  const [cheeseTypes, setCheeseTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingType, setEditingType] = useState(null);
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        setError('');
        const result = await fetchCheeseTypes();
        if (active) setCheeseTypes(result);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить типы сыра.');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  async function handleUpdate(name) {
    setSaving(true);
    setEditError('');
    try {
      const updatedType = await updateCheeseType(editingType.id, { name });
      setCheeseTypes((current) => current.map((type) => (
        type.id === updatedType.id ? updatedType : type
      )));
      setNotice(`Тип сыра «${updatedType.name}» изменён.`);
      setEditingType(null);
    } catch (updateError) {
      setEditError(updateError instanceof Error ? updateError.message : 'Не удалось изменить тип сыра.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="dashboard-page">
      {editingType && (
        <EditCheeseTypeForm
          cheeseType={editingType}
          error={editError}
          onClose={() => setEditingType(null)}
          onSubmit={handleUpdate}
          saving={saving}
        />
      )}
      <PageHeader eyebrow="Справочники" title="Виды сыра" />
      <section className="dashboard-page__card dashboard-page__panel">
        <p className="dashboard-page__result-count">Всего типов: {cheeseTypes.length}</p>
        {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
        {loading && <p className="dashboard-page__state">Загружаем типы сыра…</p>}
        {!loading && error && (
          <div className="dashboard-page__state dashboard-page__state--error" role="alert">
            <p>{error}</p>
          </div>
        )}
        {!loading && !error && cheeseTypes.length === 0 && (
          <p className="dashboard-page__state">Типов сыра пока нет.</p>
        )}
        {!loading && !error && cheeseTypes.length > 0 && (
          <div className="dashboard-page__table-scroll">
            <table className="dashboard-page__table">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Название</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>
                {cheeseTypes.map((type) => (
                  <tr key={type.id}>
                    <td>{type.id}</td>
                    <td><strong>{type.name}</strong></td>
                    <td>
                      <button
                        className="dashboard-page__button dashboard-page__button--secondary"
                        onClick={() => {
                          setNotice('');
                          setEditError('');
                          setEditingType(type);
                        }}
                        type="button"
                      >
                        Изменить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

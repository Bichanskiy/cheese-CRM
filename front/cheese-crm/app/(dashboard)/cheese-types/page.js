'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/app/auth';
import { PageHeader } from '@/app/ui/PageHeader';
import { addCheeseType, fetchCheeseTypes, updateCheeseType } from '@/util/requests/cheeseTypes';
import { EditCheeseTypeForm } from './components/EditCheeseTypeForm';
import '../../styles/dashboard-common.css';

export default function CheeseTypes() {
  const { token } = useAuth();
  const [cheeseTypes, setCheeseTypes] = useState([]);
  const [newTypeName, setNewTypeName] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState('');
  const [addNotice, setAddNotice] = useState('');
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

  async function handleAdd(event) {
    event.preventDefault();
    setAdding(true);
    setAddError('');
    setAddNotice('');

    const name = newTypeName.trim();
    try {
      await addCheeseType({ name }, token);
      setNewTypeName('');
      setAddNotice(`Тип сыра «${name}» добавлен.`);

      try {
        const result = await fetchCheeseTypes(token);
        setCheeseTypes(result);
      } catch (refreshError) {
        setAddError(
          `Тип сыра добавлен, но список не удалось обновить: ${
            refreshError instanceof Error ? refreshError.message : 'неизвестная ошибка.'
          }`,
        );
      }
    } catch (addTypeError) {
      setAddError(addTypeError instanceof Error ? addTypeError.message : 'Не удалось добавить тип сыра.');
    } finally {
      setAdding(false);
    }
  }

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
      <section aria-labelledby="cheese-type-create-title" className="dashboard-page__card dashboard-page__panel">
        <h2 className="dashboard-page__card-title" id="cheese-type-create-title">Добавить тип сыра</h2>
        {addNotice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{addNotice}</p>}
        {addError && <p className="dashboard-page__message dashboard-page__message--error" role="alert">{addError}</p>}
        <form className="dashboard-page__filters" onSubmit={handleAdd}>
          <label className="dashboard-page__filter">
            Название
            <input
              className="dashboard-page__control"
              maxLength={100}
              onChange={(event) => setNewTypeName(event.target.value)}
              required
              value={newTypeName}
            />
          </label>
          <button
            className="dashboard-page__button dashboard-page__button--primary"
            disabled={adding || !newTypeName.trim()}
            type="submit"
          >
            {adding ? 'Добавляем…' : 'Добавить тип'}
          </button>
        </form>
      </section>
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

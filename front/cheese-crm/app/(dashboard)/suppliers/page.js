"use client";

import { useEffect, useState } from "react";
import { addSupplier, deleteSupplier, fetchSuppliers } from "@/util/requests/suppliers";
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-journal.css';

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");
      setSuppliers(await fetchSuppliers());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let active = true;

    async function loadInitial() {
      try {
        const result = await fetchSuppliers();
        if (active) setSuppliers(result);
      } catch (loadError) {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Не удалось загрузить поставщиков.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setActionLoading(true);
    setError("");
    setNotice("");
    try {
      await addSupplier({ name: name.trim() });
      setName("");
      setNotice("Поставщик добавлен.");
      await load();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Не удалось добавить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleDelete(supplier) {
    setActionLoading(true);
    setError("");
    setNotice("");
    try {
      await deleteSupplier(supplier.id);
      setNotice(`Поставщик «${supplier.name}» удалён.`);
      await load();
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : "Не удалось удалить поставщика.");
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-page__header">
        <div>
          <p className="dashboard-page__eyebrow">Справочники</p>
          <h1 className="dashboard-page__title">Поставщики</h1>
        </div>
      </header>
      <section className="dashboard-page__card dashboard-page__placeholder">
        <form onSubmit={handleAdd} className="dashboard-journal__filters">
          <label className="dashboard-page__filter dashboard-journal__filter">
            <span>Название поставщика</span>
            <input
              className="dashboard-page__control"
              maxLength={255}
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Например, Ферма «Утреннее молоко»"
              required
              value={name}
            />
          </label>
          <button className="dashboard-page__button dashboard-page__button--primary" disabled={actionLoading} type="submit">
            Добавить
          </button>
        </form>
        {error && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{error}</p>}
        {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
        {loading ? (
          <p className="dashboard-page__state">Загружаем поставщиков…</p>
        ) : suppliers.length ? (
          <div className="dashboard-page__table-scroll">
            <table className="dashboard-page__table">
              <thead><tr><th>ID</th><th>Название</th><th>Действия</th></tr></thead>
              <tbody>
                {suppliers.map((supplier) => (
                  <tr key={supplier.id}>
                    <td>{supplier.id}</td>
                    <td><strong>{supplier.name}</strong></td>
                    <td>
                      <button
                        className="dashboard-page__button dashboard-page__button--secondary"
                        disabled={actionLoading}
                        onClick={() => handleDelete(supplier)}
                        type="button"
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="dashboard-page__state">Поставщиков пока нет.</p>
        )}
      </section>
    </main>
  );
}

'use client';

import { useCallback, useEffect, useState } from "react";
import { AddCheeseBatchForm } from "@/app/ui/Forms";
import { fetchCheeseBatches } from "@/util/requests/cheeseBatches";
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-batch.css';

export default function Home() {
  const [newCookOpen, setNewCookOpen] = useState(false);
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [cheeseBatches, setCheeseBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const reloadData = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");
        const batches = await fetchCheeseBatches();
        setCheeseBatches(batches.sort((a, b) => new Date(b.productionDate) - new Date(a.productionDate)));
      }
      catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка загрузки');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  const filteredBatches = cheeseBatches.filter((batch) => {
    const batchDate = batch.productionDate;
    const matchesDate = (!filterDateFrom || batchDate >= filterDateFrom)
      && (!filterDateTo || batchDate <= filterDateTo);
    return matchesDate;
  });
  const totalPages = Math.max(1, Math.ceil(filteredBatches.length / pageSize));
  const paginatedBatches = filteredBatches.slice((page - 1) * pageSize, page * pageSize);

  function resetFilters() {
    setFilterDateFrom("");
    setFilterDateTo("");
    setPage(1);
  }

  return (
      <>
        {newCookOpen && (
          <AddCheeseBatchForm
            onClose={() => setNewCookOpen(false)}
            onSuccess={reloadData}
          />
        )}
        <main className="dashboard-page dashboard-batch__wrapper">
          <header className="dashboard-page__header dashboard-batch__header">
            <div>
              <p className="dashboard-page__eyebrow dashboard-batch__header-hint">Учет производства</p>
              <h1 className="dashboard-page__title dashboard-batch__title">Партии сыра</h1>
            </div>
            <div className="dashboard-page__actions dashboard-batch__actions">
              <button onClick={() => setNewCookOpen(true)} className="dashboard-page__button dashboard-page__button--primary dashboard-batch__accept-batch" type="button">Новая варка</button>
            </div>
          </header>
          <section className="dashboard-page__card dashboard-batch__content-card">
            <div className="dashboard-batch__filters">
              <label className="dashboard-page__filter dashboard-batch__filter">
                <span>Дата варки с</span>
                <input
                  className="dashboard-page__control"
                  type="date"
                  value={filterDateFrom}
                  onChange={(event) => {
                    setFilterDateFrom(event.target.value);
                    setPage(1);
                  }}
                />
              </label>
              <label className="dashboard-page__filter dashboard-batch__filter">
                <span>Дата варки по</span>
                <input
                  className="dashboard-page__control"
                  type="date"
                  value={filterDateTo}
                  onChange={(event) => {
                    setFilterDateTo(event.target.value);
                    setPage(1);
                  }}
                />
              </label>
              {(filterDateFrom || filterDateTo) && (
                <button className="dashboard-batch__clear-filters" onClick={resetFilters} type="button">
                  Сбросить
                </button>
              )}
            </div>
            <p className="dashboard-batch__result-count">
              Найдено партий: {filteredBatches.length}
            </p>
            {loading && <p className="dashboard-page__state">Загружаем партии…</p>}
            {error && <p className="dashboard-page__state dashboard-page__state--error" role="alert">{error}</p>}
            {!loading && !error && (
            <div className="dashboard-batch__table-scroll">
              <table className="dashboard-batch__table">
                <thead>
                  <tr>
                    <th>ID партии</th>
                    <th>Дата варки</th>
                    <th>Тип сыра</th>
                    <th>Партия молока</th>
                    <th>Вес, кг</th>
                    <th>Место хранения</th>
                  </tr>
                </thead>
                <tbody>
                  {!paginatedBatches.length && (
                    <tr>
                      <td className="dashboard-batch__empty" colSpan={6}>По выбранным условиям партии не найдены.</td>
                    </tr>
                  )}
                  {paginatedBatches.map((batch) => {
                    const formattedDate = batch.productionDate;
                    return (
                      <tr key={batch.id}>
                        <td>{batch.id}</td>
                        <td>{formattedDate}</td>
                        <td>{batch.cheeseType.name}</td>
                        <td>{`RAW-${batch.milkBatch.id}`}</td>
                        <td>{batch.weight !== null ? batch.weight.toFixed(2) : '-'}</td>
                        <td>{batch.location}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            )}
            <div className="dashboard-page__pagination dashboard-batch__pagination">
              <button className="dashboard-page__button dashboard-page__button--secondary" onClick={() => setPage((prev) => Math.max(prev - 1, 1))} disabled={page === 1} type="button">
                Назад
              </button>
              <span>Страница {page} из {totalPages}</span>
              <button className="dashboard-page__button dashboard-page__button--primary" onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))} disabled={page === totalPages} type="button">
                Вперёд
              </button>
            </div>
          </section>
        </main>
      </>
    );
}

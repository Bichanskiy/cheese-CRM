'use client';

import { fetchMilkBatches } from "@/util/requests/milkBatches";
import { fetchSuppliers } from "@/util/requests/suppliers";
import { useState, useEffect, useCallback } from "react";
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-journal.css';
import { AddMilkBatchForm } from "@/app/ui/Forms";

export default function Journal() {

  const [acceptBatchOpen, setAcceptBatchOpen] = useState(false);
  const [milkBatches, setMilkBatches] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterDateFrom, setFilterDateFrom] = useState("");
  const [filterDateTo, setFilterDateTo] = useState("");
  const [filterSupplierId, setFilterSupplierId] = useState("");
  const pageSize = 10;
  const reloadBatches = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        const batches = await fetchMilkBatches();
        setMilkBatches(batches.sort((a, b) => new Date(b.acceptanceDate) - new Date(a.acceptanceDate)));
        const suppliers = await fetchSuppliers();
        setSuppliers(suppliers);
      } catch (e) {
        console.error(e instanceof Error ? e.message : 'Ошибка загрузки');
      }
    }
    load();
  }, [reloadKey]);

  const filteredBatches = milkBatches.filter((batch) => {
    const acceptanceDate = new Date(batch.acceptanceDate);
    const batchDate = `${acceptanceDate.getFullYear()}-${String(acceptanceDate.getMonth() + 1).padStart(2, '0')}-${String(acceptanceDate.getDate()).padStart(2, '0')}`;
    const matchesDate = (!filterDateFrom || batchDate >= filterDateFrom)
      && (!filterDateTo || batchDate <= filterDateTo);
    const matchesSupplier = !filterSupplierId || String(batch.supplier.id) === filterSupplierId;
    return matchesDate && matchesSupplier;
  });
  const totalPages = Math.max(1, Math.ceil(filteredBatches.length / pageSize));
  const paginatedBatches = filteredBatches.slice((page - 1) * pageSize, page * pageSize);

  function resetFilters() {
    setFilterDateFrom("");
    setFilterDateTo("");
    setFilterSupplierId("");
    setPage(1);
  }

  
  return (
    <>
      {acceptBatchOpen && (
        <AddMilkBatchForm
          onClose={() => setAcceptBatchOpen(false)}
          onSuccess={reloadBatches}
        />
      )}
      <main className="dashboard-page dashboard-journal__wrapper">
        <header className="dashboard-page__header dashboard-journal__header">
          <div>
            <p className="dashboard-page__eyebrow dashboard-journal__header-hint">Приёмка сырья</p>
            <h1 className="dashboard-page__title dashboard-journal__title">Журнал сырья</h1>
          </div>
          <div className="dashboard-page__actions dashboard-journal__actions">
            <button onClick={() => setAcceptBatchOpen(true)} className="dashboard-page__button dashboard-page__button--secondary dashboard-journal__accept-batch" type="button">Принять молоко</button>
          </div>
        </header>
        <section className="dashboard-page__card dashboard-journal__content-card">
          <div className="dashboard-journal__filters">
            <label className="dashboard-page__filter dashboard-journal__filter">
              <span>Дата приёмки с</span>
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
            <label className="dashboard-page__filter dashboard-journal__filter">
              <span>Дата приёмки по</span>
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
            <label className="dashboard-page__filter dashboard-journal__filter">
              <span>Поставщик</span>
              <select
                className="dashboard-page__control"
                value={filterSupplierId}
                onChange={(event) => {
                  setFilterSupplierId(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">Все поставщики</option>
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                ))}
              </select>
            </label>
            {(filterDateFrom || filterDateTo || filterSupplierId) && (
              <button className="dashboard-journal__clear-filters" onClick={resetFilters} type="button">
                Сбросить
              </button>
            )}
          </div>
          <p className="dashboard-journal__result-count">
            Найдено партий: {filteredBatches.length}
          </p>
          <div className="dashboard-page__table-scroll dashboard-journal__table-scroll">
            <table className="dashboard-page__table dashboard-journal__table">
              <thead>
                <tr>
                  <th>ID партии</th>
                  <th>Дата приёмки</th>
                  <th>Поставщик</th>
                  <th>Объём, л</th>
                  <th>Температура, °C</th>
                  <th>Жирность, %</th>
                  <th>Белок, %</th>
                  <th>Кислотность, °Т</th>
                </tr>
              </thead>
              <tbody>
                {!paginatedBatches.length && (
                  <tr>
                    <td className="dashboard-page__table-empty dashboard-journal__empty" colSpan={8}>По выбранным условиям партии не найдены.</td>
                  </tr>
                )}
                {paginatedBatches.map((batch) => {
                  const acceptanceDate = new Date(batch.acceptanceDate);
                  const formattedDate = `${acceptanceDate.getFullYear()}-${String(acceptanceDate.getMonth() + 1).padStart(2, '0')}-${String(acceptanceDate.getDate()).padStart(2, '0')} ${String(acceptanceDate.getHours()).padStart(2, '0')}:${String(acceptanceDate.getMinutes()).padStart(2, '0')}`;
                  return (
                    <tr key={batch.id}>
                      <td>{`RAW-${batch.id}`}</td>
                      <td>{formattedDate}</td>
                      <td>{batch.supplier.name}</td>
                      <td>{batch.volume.toFixed(2)}</td>
                      <td>{batch.temperature !== null ? batch.temperature.toFixed(1) : '-'}</td>
                      <td>{batch.fatPercentage !== null ? batch.fatPercentage.toFixed(2) : '-'}</td>
                      <td>{batch.proteinPercentage !== null ? batch.proteinPercentage.toFixed(2) : '-'}</td>
                      <td>{batch.acidity !== null ? batch.acidity.toFixed(2) : '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="dashboard-page__pagination dashboard-journal__pagination">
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

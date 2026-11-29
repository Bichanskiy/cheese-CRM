'use client';

import { useCallback, useEffect, useState } from 'react';
import { AddCheeseBatchForm } from '@/app/ui/AddCheeseBatchForm';
import { PageHeader } from '@/app/ui/PageHeader';
import { Pagination } from '@/app/ui/Pagination';
import { fetchCheeseBatches } from '@/util/requests/cheeseBatches';
import { BatchFilters } from './components/BatchFilters';
import { BatchTable } from './components/BatchTable';
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-batch.css';

export default function CheeseBatches() {
  const [newCookOpen, setNewCookOpen] = useState(false);
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [cheeseBatches, setCheeseBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const reloadData = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError('');
        const batches = await fetchCheeseBatches();
        setCheeseBatches([...batches].sort((a, b) => new Date(b.productionDate) - new Date(a.productionDate)));
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить партии сыра.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  const filteredBatches = cheeseBatches.filter((batch) => (
    (!filterDateFrom || batch.productionDate >= filterDateFrom)
    && (!filterDateTo || batch.productionDate <= filterDateTo)
  ));
  const totalPages = Math.max(1, Math.ceil(filteredBatches.length / pageSize));
  const paginatedBatches = filteredBatches.slice((page - 1) * pageSize, page * pageSize);

  function resetFilters() {
    setFilterDateFrom('');
    setFilterDateTo('');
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
        <PageHeader
          actions={(
            <button
              className="dashboard-page__button dashboard-page__button--primary"
              onClick={() => setNewCookOpen(true)}
              type="button"
            >
              Новая варка
            </button>
          )}
          className="dashboard-batch__header"
          eyebrow="Учёт производства"
          title="Партии сыра"
        />
        <section className="dashboard-page__card dashboard-page__panel">
          <BatchFilters
            filterDateFrom={filterDateFrom}
            filterDateTo={filterDateTo}
            onDateFromChange={(value) => {
              setFilterDateFrom(value);
              setPage(1);
            }}
            onDateToChange={(value) => {
              setFilterDateTo(value);
              setPage(1);
            }}
            onReset={resetFilters}
          />
          <p className="dashboard-page__result-count">
            Найдено партий: {filteredBatches.length}
          </p>
          {loading && <p className="dashboard-page__state">Загружаем партии сыра…</p>}
          {!loading && error && (
            <div className="dashboard-page__state dashboard-page__state--error" role="alert">
              <p>{error}</p>
              <button
                className="dashboard-page__button dashboard-page__button--ghost"
                onClick={reloadData}
                type="button"
              >
                Повторить
              </button>
            </div>
          )}
          {!loading && !error && (
            <>
              <BatchTable batches={paginatedBatches} />
              {filteredBatches.length > 0 && (
                <Pagination
                  ariaLabel="Страницы партий сыра"
                  onPageChange={setPage}
                  page={page}
                  totalPages={totalPages}
                />
              )}
            </>
          )}
        </section>
      </main>
    </>
  );
}

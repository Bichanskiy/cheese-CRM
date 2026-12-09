'use client';

import { useCallback, useEffect, useState } from 'react';
import { AddCheeseBatchForm } from '@/app/ui/AddCheeseBatchForm';
import { PageHeader } from '@/app/ui/PageHeader';
import { Pagination } from '@/app/ui/Pagination';
import { fetchTasks } from '@/util/requests/tasks';
import { fetchCheeseBatches, updateCheeseBatch } from '@/util/requests/cheeseBatches';
import { BatchFilters } from './components/BatchFilters';
import { BatchTable } from './components/BatchTable';
import { EditCheeseBatchForm } from './components/EditCheeseBatchForm';
import { CheesePassport } from '../view/components/CheesePassport';
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-batch.css';
import '../../styles/dashboard-view.css';

export default function CheeseBatches() {
  const [newCookOpen, setNewCookOpen] = useState(false);
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [cheeseBatches, setCheeseBatches] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tasksLoading, setTasksLoading] = useState(true);
  const [tasksError, setTasksError] = useState('');
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingBatch, setEditingBatch] = useState(null);
  const [savingBatch, setSavingBatch] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const reloadData = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError('');
        const batches = await fetchCheeseBatches();
        const sortedBatches = [...batches].sort(
          (a, b) => new Date(b.productionDate) - new Date(a.productionDate),
        );
        setCheeseBatches(sortedBatches);
        setSelectedBatchId((selectedId) => (
          sortedBatches.some((batch) => batch.id === selectedId)
            ? selectedId
            : sortedBatches[0]?.id ?? null
        ));
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить партии сыра.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  useEffect(() => {
    let active = true;

    async function loadTasks() {
      try {
        setTasksLoading(true);
        setTasksError('');
        const batchTasks = await fetchTasks();
        if (active) setTasks(batchTasks);
      } catch (loadError) {
        if (active) {
          setTasksError(loadError instanceof Error
            ? loadError.message
            : 'Не удалось загрузить историю ухода за партиями.');
        }
      } finally {
        if (active) setTasksLoading(false);
      }
    }

    loadTasks();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const filteredBatches = cheeseBatches.filter((batch) => (
    (!filterDateFrom || batch.productionDate >= filterDateFrom)
    && (!filterDateTo || batch.productionDate <= filterDateTo)
  ));
  const totalPages = Math.max(1, Math.ceil(filteredBatches.length / pageSize));
  const paginatedBatches = filteredBatches.slice((page - 1) * pageSize, page * pageSize);
  const selectedBatch = cheeseBatches.find((batch) => batch.id === selectedBatchId)
    || cheeseBatches[0]
    || null;
  const selectedTasks = tasks
    .filter((task) => task.cheeseBatch?.id === selectedBatch?.id)
    .sort((a, b) => a.plannedDate.localeCompare(b.plannedDate) || a.id - b.id);
  const batchOptions = cheeseBatches.map((batch) => ({
    id: batch.id,
    name: `${batch.cheeseType?.name || 'Сыр'} · партия ${String(batch.id).padStart(4, '0')}`,
  }));
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  function resetFilters() {
    setFilterDateFrom('');
    setFilterDateTo('');
    setPage(1);
  }

  async function handleUpdateBatch(batch, values) {
    setSavingBatch(true);
    setActionError('');
    setNotice('');
    try {
      await updateCheeseBatch(batch.id, values);
      setCheeseBatches((current) => current.map((item) => (
        item.id === batch.id
          ? { ...item, weight: values.weight, location: values.location }
          : item
      )));
      setNotice(`Партия №${batch.id} изменена.`);
      setEditingBatch(null);
    } catch (updateError) {
      setActionError(updateError instanceof Error ? updateError.message : 'Не удалось изменить партию сыра.');
    } finally {
      setSavingBatch(false);
    }
  }

  return (
    <>
      {editingBatch && (
        <EditCheeseBatchForm
          batch={editingBatch}
          error={actionError}
          onClose={() => setEditingBatch(null)}
          onSubmit={(values) => handleUpdateBatch(editingBatch, values)}
          saving={savingBatch}
        />
      )}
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
        <div className="dashboard-batch__content">
          <section className="dashboard-page__card dashboard-page__panel dashboard-batch__list-card">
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
            {actionError && !editingBatch && (
              <p className="dashboard-page__state dashboard-page__state--error" role="alert">{actionError}</p>
            )}
            {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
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
                <BatchTable
                  batches={paginatedBatches}
                  onEdit={(batch) => {
                    setActionError('');
                    setEditingBatch(batch);
                  }}
                  onSelectBatch={setSelectedBatchId}
                  selectedBatchId={selectedBatch?.id}
                />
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
          <CheesePassport
            batchOptions={batchOptions}
            onRetryTasks={reloadData}
            onSelectBatch={setSelectedBatchId}
            selectedBatch={selectedBatch}
            selectedBatchId={selectedBatch?.id}
            selectedTasks={selectedTasks}
            tasksError={tasksError}
            tasksLoading={tasksLoading}
            todayStr={todayStr}
          />
        </div>
      </main>
    </>
  );
}

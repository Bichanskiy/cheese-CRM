'use client';

import { useCallback, useEffect, useState } from 'react';
import { AddMilkBatchForm } from '@/app/ui/AddMilkBatchForm';
import { PageHeader } from '@/app/ui/PageHeader';
import { Pagination } from '@/app/ui/Pagination';
import { fetchMilkBatches, updateMilkBatch } from '@/util/requests/milkBatches';
import { fetchSuppliers } from '@/util/requests/suppliers';
import { JournalFilters } from './components/JournalFilters';
import { JournalTable } from './components/JournalTable';
import { EditMilkBatchForm } from './components/EditMilkBatchForm';
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-journal.css';

export default function Journal() {
  const [acceptBatchOpen, setAcceptBatchOpen] = useState(false);
  const [milkBatches, setMilkBatches] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [editingBatch, setEditingBatch] = useState(null);
  const [savingBatch, setSavingBatch] = useState(false);
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [filterSupplierId, setFilterSupplierId] = useState('');
  const pageSize = 10;
  const reloadBatches = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError('');
        const [batches, supplierOptions] = await Promise.all([
          fetchMilkBatches(),
          fetchSuppliers(),
        ]);
        setMilkBatches([...batches].sort((a, b) => new Date(b.acceptanceDate) - new Date(a.acceptanceDate)));
        setSuppliers(supplierOptions);
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : 'Не удалось загрузить журнал сырья.');
      } finally {
        setLoading(false);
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
    setFilterDateFrom('');
    setFilterDateTo('');
    setFilterSupplierId('');
    setPage(1);
  }

  async function handleUpdateBatch(batch, values) {
    setSavingBatch(true);
    setActionError('');
    setNotice('');
    try {
      await updateMilkBatch(batch.id, values);
      const supplier = suppliers.find((item) => item.id === values.supplierId);
      setMilkBatches((current) => current.map((item) => (
        item.id === batch.id
          ? {
            ...item,
            supplier,
            acceptanceDate: values.acceptanceDate,
            volume: values.volume,
            temperature: values.temperature,
            fatPercentage: values.fatPercentage,
            proteinPercentage: values.proteinPercentage,
            acidity: values.acidity,
          }
          : item
      )).sort((left, right) => new Date(right.acceptanceDate) - new Date(left.acceptanceDate)));
      setNotice(`Партия молока №${batch.id} изменена.`);
      setEditingBatch(null);
    } catch (updateError) {
      setActionError(updateError instanceof Error ? updateError.message : 'Не удалось изменить партию молока.');
    } finally {
      setSavingBatch(false);
    }
  }

  return (
    <>
      {editingBatch && (
        <EditMilkBatchForm
          batch={editingBatch}
          error={actionError}
          onClose={() => setEditingBatch(null)}
          onSubmit={(values) => handleUpdateBatch(editingBatch, values)}
          saving={savingBatch}
          suppliers={suppliers}
        />
      )}
      {acceptBatchOpen && (
        <AddMilkBatchForm
          onClose={() => setAcceptBatchOpen(false)}
          onSuccess={reloadBatches}
        />
      )}
      <main className="dashboard-page dashboard-journal__wrapper">
        <PageHeader
          actions={(
            <button
              className="dashboard-page__button dashboard-page__button--primary"
              onClick={() => setAcceptBatchOpen(true)}
              type="button"
            >
              Принять молоко
            </button>
          )}
          className="dashboard-journal__header"
          eyebrow="Приёмка сырья"
          title="Журнал сырья"
        />
        <section className="dashboard-page__card dashboard-page__panel">
          <JournalFilters
            filterDateFrom={filterDateFrom}
            filterDateTo={filterDateTo}
            filterSupplierId={filterSupplierId}
            suppliers={suppliers}
            onDateFromChange={(value) => {
              setFilterDateFrom(value);
              setPage(1);
            }}
            onDateToChange={(value) => {
              setFilterDateTo(value);
              setPage(1);
            }}
            onReset={resetFilters}
            onSupplierChange={(value) => {
              setFilterSupplierId(value);
              setPage(1);
            }}
          />
          <p className="dashboard-page__result-count">
            Найдено партий: {filteredBatches.length}
          </p>
          {actionError && !editingBatch && (
            <p className="dashboard-page__state dashboard-page__state--error" role="alert">{actionError}</p>
          )}
          {notice && <p className="dashboard-page__message dashboard-page__message--success" role="status">{notice}</p>}
          {loading && <p className="dashboard-page__state">Загружаем партии молока…</p>}
          {!loading && error && (
            <div className="dashboard-page__state dashboard-page__state--error" role="alert">
              <p>{error}</p>
              <button className="dashboard-page__button dashboard-page__button--ghost" onClick={reloadBatches} type="button">
                Повторить
              </button>
            </div>
          )}
          {!loading && !error && (
            <>
              <JournalTable
                batches={paginatedBatches}
                onEdit={(batch) => {
                  setActionError('');
                  setEditingBatch(batch);
                }}
              />
              {filteredBatches.length > 0 && (
                <Pagination
                  ariaLabel="Страницы журнала сырья"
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

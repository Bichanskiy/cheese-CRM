'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchTasks } from '@/util/requests/tasks';
import { fetchCheeseBatches } from '@/util/requests/cheeseBatches';
import { AddCheeseBatchForm } from '@/app/ui/AddCheeseBatchForm';
import { AddMilkBatchForm } from '@/app/ui/AddMilkBatchForm';
import { formatDate } from './view-utils';
import { ViewHeader } from './components/ViewHeader';
import { ViewStatistics } from './components/ViewStatistics';
import { TodayTasksCard } from './components/TodayTasksCard';
import { CheesePassport } from './components/CheesePassport';
import '../../styles/dashboard-common.css';
import '../../styles/dashboard-view.css';

export default function View() {
  const [today, setToday] = useState(formatDate(new Date()));
  const [acceptBatchOpen, setAcceptBatchOpen] = useState(false);
  const [newCookOpen, setNewCookOpen] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [cheeseBatches, setCheeseBatches] = useState([]);
  const [selectedBatchId, setSelectedBatchId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const reloadData = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError('');
        const [t, c] = await Promise.all([fetchTasks(), fetchCheeseBatches()]);
        setTasks(t);
        setCheeseBatches(c);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Ошибка загрузки');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [reloadKey]);

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const todayTasks = tasks.filter((t) => t.plannedDate === todayStr);
  const paginatedTasks = todayTasks.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(todayTasks.length / pageSize));
  const completedToday = todayTasks.filter((t) => t.status === 'COMPLETED').length;
  const overdueTasks = tasks.filter((t) => t.status === 'PENDING' && t.plannedDate < todayStr).length;
  const firstBatch = cheeseBatches[0] || tasks[0]?.cheeseBatch;
  const selectedBatch = cheeseBatches.find((batch) => batch.id === selectedBatchId)
    || tasks.find((task) => task.cheeseBatch?.id === selectedBatchId)?.cheeseBatch
    || firstBatch;
  const batchOptions = cheeseBatches.map((batch) => ({
    id: batch.id,
    name: `${batch.cheeseType?.name || 'Сыр'} · партия ${String(batch.id).padStart(4, '0')}`,
  }));
  const selectedTasks = tasks
    .filter((task) => task.cheeseBatch?.id === selectedBatch?.id)
    .sort((a, b) => a.plannedDate.localeCompare(b.plannedDate) || a.id - b.id);

  return (
    <>
      {acceptBatchOpen && (
        <AddMilkBatchForm onClose={() => setAcceptBatchOpen(false)} onSuccess={reloadData} />
      )}
      {newCookOpen && (
        <AddCheeseBatchForm onClose={() => setNewCookOpen(false)} onSuccess={reloadData} />
      )}
      <main className="dashboard-page dashboard-view__wrapper">
        <ViewHeader
          onAcceptMilk={() => setAcceptBatchOpen(true)}
          onNewCook={() => setNewCookOpen(true)}
          today={today || ' '}
        />
        <ViewStatistics
          batchCount={cheeseBatches.length}
          completedCount={completedToday}
          overdueCount={overdueTasks}
          todayCount={todayTasks.length}
        />
        <section className="dashboard-view__content">
          <TodayTasksCard
            cheeseBatches={cheeseBatches}
            error={error}
            loading={loading}
            onPageChange={setPage}
            onRetry={reloadData}
            onSelectBatch={setSelectedBatchId}
            page={page}
            paginatedTasks={paginatedTasks}
            selectedBatchId={selectedBatch?.id}
            todayStr={todayStr}
            todayTasks={todayTasks}
            totalPages={totalPages}
          />
          <CheesePassport
            batchOptions={batchOptions}
            onSelectBatch={(value) => setSelectedBatchId(value ? Number(value) : null)}
            selectedBatch={selectedBatch}
            selectedBatchId={selectedBatchId}
            selectedTasks={selectedTasks}
            todayStr={todayStr}
          />
        </section>
      </main>
    </>
  );
}

'use client';

import { useCallback, useEffect, useState } from 'react';
import { fetchTasks } from '@/util/requests/tasks';
import { fetchCheeseBatches } from '@/util/requests/cheeseBatches';
import '../../styles/dashboard-view.css';
import { AddCheeseBatchForm, AddMilkBatchForm } from '@/app/ui/Forms';

function formatDate(date) {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(date).filter(({ type }) => ['day', 'month', 'year'].includes(type)).map(({ value }) => value).join(' ');
}

function statusType(status) {
  if (status === 'COMPLETED') return 'complete';
  if (status === 'PENDING') return 'waiting';
  return 'overdue';
}

function statusLabel(status) {
  if (status === 'COMPLETED') return 'Выполнено';
  if (status === 'PENDING') return 'Ожидает';
  return 'Просрочено';
}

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
        const [t, c] = await Promise.all([fetchTasks(), fetchCheeseBatches()]);
        setTasks(t); setCheeseBatches(c);
      } catch (e) { setError(e instanceof Error ? e.message : 'Ошибка загрузки'); }
      finally { setLoading(false); }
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
  const milkBatch = selectedBatch?.milkBatch;
  const supplier = milkBatch?.supplier;

  return (
    <div style={{ width: '100%' }}>
      {acceptBatchOpen && (
        <AddMilkBatchForm
          onClose={() => setAcceptBatchOpen(false)}
          onSuccess={reloadData}
        />
      )}
      {newCookOpen && (
        <AddCheeseBatchForm
          onClose={() => setNewCookOpen(false)}
          onSuccess={reloadData}
        />
      )}
      <main className="dashboard-view__wrapper">
        <header className="dashboard-view__header">
          <div>
            <p className="dashboard-view__date">{today || '\u00a0'}</p>
            <h1 className="dashboard-view__title">Сегодня в камерах</h1>
          </div>
          <div className="dashboard-view__actions">
            <button onClick={() => setAcceptBatchOpen(true)} className="dashboard-view__accept-batch" type="button">Принять молоко</button>
            <button onClick={() => setNewCookOpen(true)} className="dashboard-view__new-cook" type="button">Новая варка</button>
          </div>
        </header>
        <section className="dashboard-view__statistics" aria-label="Сводка за сегодня">
          <article className="dashboard-view__statistic-card"><p className="dashboard-view__statistic-key">Задач на сегодня</p><p className="dashboard-view__statistic-value">{todayTasks.length}</p></article>
          <article className="dashboard-view__statistic-card"><p className="dashboard-view__statistic-key">Выполнено</p><p className="dashboard-view__statistic-value dashboard-view__statistic-value--complete">{completedToday}</p></article>
          <article className="dashboard-view__statistic-card"><p className="dashboard-view__statistic-key">Просрочено</p><p className="dashboard-view__statistic-value dashboard-view__statistic-value--overdue">{overdueTasks}</p></article>
          <article className="dashboard-view__statistic-card"><p className="dashboard-view__statistic-key">Партий в камерах</p><p className="dashboard-view__statistic-value">{cheeseBatches.length}</p></article>
        </section>
        <section className="dashboard-view__content">
          <div className="dashboard-view__tasks-card">
            <h2 className="dashboard-view__section-title">Задачи по стеллажам</h2>
            <p className="dashboard-view__selection-hint">Нажмите на задачу, чтобы открыть паспорт сыра.</p>
            {loading ? <p>Загрузка...</p> : error ? <p className="form-message">{error}</p> : (
              <>
                <div className="dashboard-view__table-scroll">
                  <table className="dashboard-view__tasks-table">
                    <thead><tr><th>Сыр</th><th>Место</th><th>Операция</th><th>Исполнитель</th><th>Статус</th></tr></thead>
                    <tbody>
                      {!todayTasks.length && (
                        <tr>
                          <td colSpan={5}>На сегодня задач нет.</td>
                        </tr>
                      )}
                      {paginatedTasks.map((task) => {
                        const batch = cheeseBatches.find((cheeseBatch) => cheeseBatch.id === task.cheeseBatch?.id)
                          || task.cheeseBatch;
                        const batchNumber = batch?.id || '—';
                        const cheeseTypeName = batch?.cheeseType?.name || '—';
                        const location = batch?.location || '—';
                        const operation = task.affinageRule?.actionName || '—';
                        const assignee = task.executedBy ? task.executedBy.login : '—';
                        return (
                          <tr
                            key={task.id}
                            className={`dashboard-view__task-row${batch?.id === selectedBatch?.id ? ' dashboard-view__task-row--selected' : ''}`}
                            tabIndex={0}
                            aria-label={`Показать паспорт сыра: ${cheeseTypeName}, партия ${batchNumber}`}
                            onClick={() => {
                              if (batch) setSelectedBatchId(batch.id);
                            }}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                if (batch) setSelectedBatchId(batch.id);
                              }
                            }}
                          >
                            <td className="dashboard-view__batch-number">{cheeseTypeName}<br /> Партия {batchNumber}</td>
                            <td>{location}</td>
                            <td>{operation}</td>
                            <td>{assignee}</td>
                            <td><span className={`dashboard-view__status dashboard-view__status--${statusType(task.status)}`}>{statusLabel(task.status)}</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="dashboard-view__pagination" style={{ display: 'flex', gap: '8px', marginTop: '12px', alignItems: 'center' }}>
                  <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="form-button form-button--secondary" style={{ padding: '4px 10px', fontSize: '13px' }}>Назад</button>
                  <span style={{ fontSize: '13px', color: 'rgb(74, 90, 80)' }}>Страница {page} из {totalPages}</span>
                  <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages} className="form-button form-button--primary" style={{ padding: '4px 10px', fontSize: '13px' }}>Вперёд</button>
                </div>
              </>
            )}
          </div>
          <aside className="dashboard-view__passport-card">
            <p className="dashboard-view__passport-label">Паспорт сыра</p>
            {selectedBatch ? (
              <>
                <h2 className="dashboard-view__passport-title">{selectedBatch.cheeseType?.name || 'Сыр'}</h2>
                <p className="dashboard-view__passport-details">
                  Партия: {selectedBatch.id}<br />
                  Молоко: {milkBatch ? `RAW-${milkBatch.id}` : '—'}<br />
                  Поставщик: {supplier ? supplier.name : '—'}<br />
                  Дата варки: {selectedBatch.productionDate}<br />
                  Место: {selectedBatch.location}<br />
                  Вес: {selectedBatch.weight} кг
                </p>
                <ul className="dashboard-view__timeline">
                  {tasks.filter((task) => task.cheeseBatch?.id === selectedBatch.id).map((t) => (
                    <li key={t.id} className={`dashboard-view__timeline-item dashboard-view__timeline-item--${t.status === 'COMPLETED' ? 'complete' : t.status === 'PENDING' ? 'current' : 'planned'}`}>
                      {t.affinageRule?.actionName || '—'} — {t.status === 'COMPLETED' ? 'выполнено' : t.status === 'PENDING' ? 'ожидается' : 'запланировано'}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h2 className="dashboard-view__passport-title">Нет данных</h2>
                <p className="dashboard-view__passport-details">Партии сыра отсутствуют.</p>
              </>
            )}
          </aside>
        </section>
      </main>
    </div>
  );
}

'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { completeTask, fetchTasks } from '@/util/requests/tasks';
import '@/app/styles/employee.css';

function getLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatShiftDate(date) {
  return new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

function getLocationParts(location = '') {
  const camera = location.match(/(?:камера|camera)[\s№#:. -]*(\d+)/i);
  const rack = location.match(/(?:стеллаж|rack)[\s№#:. -]*(\d+)/i);
  const shelf = location.match(/(?:полка|shelf)[\s№#:. -]*(\d+)/i);

  return {
    camera: camera ? `Камера ${camera[1]}` : 'Камера не указана',
    rack: rack ? Number(rack[1]) : Number.POSITIVE_INFINITY,
    rackLabel: rack ? `Стеллаж ${rack[1]}` : 'Стеллаж не указан',
    shelf: shelf ? Number(shelf[1]) : Number.POSITIVE_INFINITY,
    shelfLabel: shelf ? `Полка ${shelf[1]}` : 'Полка не указана',
  };
}

function compareLocations(left, right) {
  return left.camera.localeCompare(right.camera, 'ru', { numeric: true })
    || left.rack - right.rack
    || left.shelf - right.shelf;
}

function getTaskCountLabel(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'задач';
  if (last === 1) return 'задача';
  if (last >= 2 && last <= 4) return 'задачи';
  return 'задач';
}

export default function EmployeeShift() {
  const [tasks, setTasks] = useState([]);
  const [checkedTaskIds, setCheckedTaskIds] = useState(() => new Set());
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const today = getLocalDate(new Date());
  const reloadTasks = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setLoadError('');
      try {
        const result = await fetchTasks();
        if (active) setTasks(result);
      } catch (error) {
        if (active) {
          setLoadError(error instanceof Error ? error.message : 'Не удалось загрузить задачи.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const shiftTasks = useMemo(
    () => tasks.filter((task) => task.status === 'PENDING' && task.plannedDate <= today),
    [tasks, today],
  );
  const groupedTasks = useMemo(() => {
    const groups = new Map();

    shiftTasks.forEach((task) => {
      const location = getLocationParts(task.cheeseBatch.location);
      const key = `${location.camera}|${location.rackLabel}|${location.shelfLabel}`;
      const group = groups.get(key) ?? { ...location, tasks: [] };
      group.tasks.push(task);
      groups.set(key, group);
    });

    return [...groups.values()].sort(compareLocations);
  }, [shiftTasks]);

  const completedCount = shiftTasks.filter((task) => checkedTaskIds.has(task.id)).length;
  const selectedTasks = shiftTasks.filter((task) => checkedTaskIds.has(task.id));
  const canSubmit = selectedTasks.length > 0;

  function toggleTask(taskId) {
    setCheckedTaskIds((current) => {
      const next = new Set(current);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
    setActionError('');
    setNotice('');
  }

  function updateComment(taskId, value) {
    setComments((current) => ({ ...current, [taskId]: value }));
  }

  async function submitReport() {
    if (!canSubmit || submitting) return;

    setSubmitting(true);
    setActionError('');
    setNotice('');
    let completed = 0;

    try {
      for (const task of selectedTasks) {
        await completeTask(task.id);
        completed += 1;
        setTasks((current) => current.filter((item) => item.id !== task.id));
        setCheckedTaskIds((current) => {
          const next = new Set(current);
          next.delete(task.id);
          return next;
        });
        setComments((current) => {
          const next = { ...current };
          delete next[task.id];
          return next;
        });
      }

      setNotice(`Отчёт отправлен. Выполнено задач: ${completed}.`);
    } catch (error) {
      const reason = error instanceof Error ? error.message : 'Не удалось отправить отчёт.';
      setActionError(
        completed
          ? `Отчёт отправлен частично: сохранено задач ${completed} из ${selectedTasks.length}. ${reason}`
          : reason,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="employee-page">
      <header className="employee-page__hero">
        <div className="employee-page__hero-content">
          <p className="employee-page__eyebrow">
            Рабочее место · {formatShiftDate(new Date())}
            {groupedTasks.length === 1 && ` · ${groupedTasks[0].camera}`}
          </p>
          <h1 className="employee-page__title">Сменное задание</h1>
        </div>
      </header>

      <div className="employee-page__content">
        <section aria-label="Сменный чек-лист" className="employee-page__checklist">
          {loading && <p className="employee-page__state">Загружаем задания смены…</p>}
          {!loading && loadError && (
            <div className="employee-page__state employee-page__state--error" role="alert">
              <p>Не удалось загрузить задания: {loadError}</p>
              <button onClick={reloadTasks} type="button">Повторить</button>
            </div>
          )}
          {!loading && !loadError && !shiftTasks.length && (
            <div className="employee-page__empty-state">
              <span aria-hidden="true" className="employee-page__empty-icon">✓</span>
              <h2>Все задачи смены выполнены</h2>
              <p>На сегодня нет просроченных или ожидающих заданий.</p>
            </div>
          )}
          {!loading && !loadError && groupedTasks.map((group) => (
            <section
              aria-label={`${group.camera}, ${group.rackLabel}, ${group.shelfLabel}`}
              className="employee-page__location-group"
              key={`${group.camera}-${group.rackLabel}-${group.shelfLabel}`}
            >
              <div className="employee-page__group-heading">
                <div>
                  <p>{group.camera} · {group.rackLabel}</p>
                  <h2>{group.shelfLabel}</h2>
                </div>
                <span className="employee-page__group-count">
                  {group.tasks.length} {getTaskCountLabel(group.tasks.length)}
                </span>
              </div>

              <div className="employee-page__task-list">
                {group.tasks.map((task) => {
                  const checked = checkedTaskIds.has(task.id);
                  const batch = String(task.cheeseBatch.id).padStart(4, '0');

                  return (
                    <article
                      className={`employee-page__task-card${checked ? ' employee-page__task-card--checked' : ''}`}
                      key={task.id}
                    >
                      <div className="employee-page__task-main">
                        <label className="employee-page__task-check">
                          <input
                            checked={checked}
                            disabled={submitting}
                            onChange={() => toggleTask(task.id)}
                            type="checkbox"
                          />
                          <span aria-hidden="true" className="employee-page__checkmark">✓</span>
                          <span className="employee-page__visually-hidden">
                            Отметить задачу «{task.affinageRule.actionName}», партия {batch}
                          </span>
                        </label>
                        <div className="employee-page__task-details">
                          <p className="employee-page__batch">Партия {batch}</p>
                          <p className="employee-page__cheese">{task.cheeseBatch.cheeseType.name}</p>
                        </div>
                      </div>
                      <p className="employee-page__task-action">{task.affinageRule.actionName}</p>
                      <label className="employee-page__comment">
                        <span>Комментарий <span className="employee-page__optional">(необязательно)</span></span>
                        <textarea
                          disabled={submitting}
                          maxLength={500}
                          onChange={(event) => updateComment(task.id, event.target.value)}
                          placeholder="Добавьте заметку к задаче"
                          rows={2}
                          value={comments[task.id] ?? ''}
                        />
                        <small className="employee-page__comment-hint">
                          Текущий API не сохраняет комментарии
                        </small>
                      </label>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
          {actionError && (
            <p className="employee-page__message employee-page__message--error" role="alert">
              {actionError}
            </p>
          )}
          {notice && (
            <p className="employee-page__message employee-page__message--success" role="status">
              {notice}
            </p>
          )}
        </section>
      </div>

      <footer className="employee-page__report-bar">
        <div className="employee-page__report-content">
          <p className="employee-page__progress" aria-live="polite">
            Отмечено {completedCount} из {shiftTasks.length}
          </p>
          <button
            className="employee-page__submit"
            disabled={!canSubmit || submitting || loading || Boolean(loadError)}
            onClick={submitReport}
            type="button"
          >
            {submitting ? 'Отправляем отчёт…' : 'Отправить отчёт'}
          </button>
        </div>
      </footer>
    </main>
  );
}

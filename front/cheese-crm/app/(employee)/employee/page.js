'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/app/auth';
import { completeTask, fetchTodayTasks } from '@/util/requests/tasks';
import { getLocalDate, normalizeLocation } from './employee-utils';
import { EmployeeHeader } from './components/EmployeeHeader';
import { EmployeeChecklist } from './components/EmployeeChecklist';
import { ReportBar } from './components/ReportBar';
import '@/app/styles/dashboard-common.css';
import '@/app/styles/employee.css';

export default function EmployeeShift() {
  const { token } = useAuth();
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
        const result = await fetchTodayTasks(token);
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
  }, [reloadKey, token]);

  const shiftTasks = useMemo(
    () => tasks.filter((task) => task.status === 'PENDING' && task.plannedDate === today),
    [tasks, today],
  );
  const groupedTasks = useMemo(() => {
    const groups = new Map();

    shiftTasks.forEach((task) => {
      const location = normalizeLocation(task.cheeseBatch.location);
      const group = groups.get(location) ?? { location, tasks: [] };
      group.tasks.push(task);
      groups.set(location, group);
    });

    return [...groups.values()].sort((left, right) => (
      left.location.localeCompare(right.location, 'ru', { numeric: true })
    ));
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
        await completeTask(task.id, token);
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
      <EmployeeHeader
        date={new Date()}
        location={groupedTasks.length === 1 ? groupedTasks[0].location : undefined}
      />
      <EmployeeChecklist
        actionError={actionError}
        checkedTaskIds={checkedTaskIds}
        comments={comments}
        groupedTasks={groupedTasks}
        loadError={loadError}
        loading={loading}
        notice={notice}
        onRetry={reloadTasks}
        onToggleTask={toggleTask}
        onUpdateComment={updateComment}
        shiftTasks={shiftTasks}
        submitting={submitting}
      />
      <ReportBar
        canSubmit={canSubmit}
        completedCount={completedCount}
        loadError={loadError}
        loading={loading}
        onSubmit={submitReport}
        submitting={submitting}
        totalTasks={shiftTasks.length}
      />
    </main>
  );
}

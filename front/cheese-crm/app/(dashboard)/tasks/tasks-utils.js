import { taskStatusLabels } from '@/util/z-utils';

export function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

export function formatDateHeading(value, today) {
  const date = new Date(`${value}T00:00:00`);
  const formatted = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(date);
  if (value === today) return `Сегодня, ${formatted}`;
  if (value === addDays(today, 1)) return `Завтра, ${formatted}`;
  return formatted;
}

export function formatDateTime(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

export function getCamera(location) {
  return location?.match(/камера\s*\d+/i)?.[0] ?? 'Камера не указана';
}

export function getStatus(task, today) {
  if (task.status === 'PENDING' && task.plannedDate < today) {
    return { label: 'Просрочено', className: 'overdue' };
  }
  if (task.status === 'PENDING') return { label: 'Ожидает', className: 'pending' };
  return {
    label: taskStatusLabels[task.status] ?? task.status,
    className: task.status.toLowerCase(),
  };
}

export function matchesTab(task, tab, today, weekStart, weekEnd) {
  if (tab === 'all') return true;
  if (tab === 'overdue') return task.status === 'PENDING' && task.plannedDate < today;
  if (tab === 'completed') return task.status === 'COMPLETED';
  return task.plannedDate >= weekStart && task.plannedDate <= weekEnd;
}

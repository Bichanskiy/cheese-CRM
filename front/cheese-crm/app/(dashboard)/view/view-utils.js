export function formatDate(date) {
  const dateParts = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).formatToParts(date);
  return dateParts
    .filter(({ type }) => ['day', 'month', 'year'].includes(type))
    .map(({ value }) => value)
    .join(' ');
}

export function formatDateValue(value) {
  return value ? formatDate(new Date(`${value}T00:00:00`)) : '—';
}

export function formatDateTime(value) {
  if (!value) return '—';
  return new Date(value).toLocaleString('ru-RU', {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

export function statusType(status, plannedDate, today) {
  if (status === 'COMPLETED') return 'complete';
  if (status === 'IN_PROGRESS') return 'in_progress';
  if (status === 'PENDING' && plannedDate < today) return 'overdue';
  return 'waiting';
}

export function statusLabel(status, plannedDate, today) {
  if (status === 'COMPLETED') return 'Выполнено';
  if (status === 'IN_PROGRESS') return 'В работе';
  if (status === 'PENDING' && plannedDate < today) return 'Просрочено';
  return 'Ожидает';
}

import { LocationGroup } from './LocationGroup';

export function EmployeeChecklist({
  loading,
  loadError,
  shiftTasks,
  groupedTasks,
  checkedTaskIds,
  comments,
  submitting,
  actionError,
  notice,
  onRetry,
  onToggleTask,
  onUpdateComment,
}) {
  return (
    <div className="employee-page__content">
      <section aria-label="Сменный чек-лист" className="employee-page__checklist">
        {loading && <p className="dashboard-page__state employee-page__state">Загружаем задания смены…</p>}
        {!loading && loadError && (
          <div className="dashboard-page__state dashboard-page__state--error employee-page__state" role="alert">
            <p>Не удалось загрузить задания: {loadError}</p>
            <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetry} type="button">Повторить</button>
          </div>
        )}
        {!loading && !loadError && !shiftTasks.length && (
          <div className="dashboard-page__card employee-page__empty-state">
            <span aria-hidden="true" className="employee-page__empty-icon">✓</span>
            <h2>Все задачи смены выполнены</h2>
            <p>На сегодня нет просроченных или ожидающих заданий.</p>
          </div>
        )}
        {!loading && !loadError && groupedTasks.map((group) => (
          <LocationGroup
            checkedTaskIds={checkedTaskIds}
            comments={comments}
            group={group}
            key={group.location}
            onToggleTask={onToggleTask}
            onUpdateComment={onUpdateComment}
            submitting={submitting}
          />
        ))}
        {actionError && (
          <p className="dashboard-page__message dashboard-page__message--error employee-page__message" role="alert">
            {actionError}
          </p>
        )}
        {notice && (
          <p className="dashboard-page__message dashboard-page__message--success employee-page__message" role="status">
            {notice}
          </p>
        )}
      </section>
    </div>
  );
}

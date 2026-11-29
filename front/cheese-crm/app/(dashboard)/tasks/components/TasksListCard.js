import { Pagination } from '@/app/ui/Pagination';
import { formatDateHeading, formatDateTime, getStatus } from '../tasks-utils';

export function TasksListCard({
  loading,
  loadError,
  onRetry,
  actionError,
  notice,
  tasksCount,
  filteredTasks,
  groupedTasks,
  today,
  completingId,
  onComplete,
  page,
  totalPages,
  onPageChange,
}) {
  return (
    <section aria-label="Задачи по дням" className="dashboard-page__card dashboard-tasks__list-card">
      {actionError && (
        <p className="dashboard-page__message dashboard-page__message--error dashboard-tasks__message" role="alert">
          {actionError}
        </p>
      )}
      {notice && (
        <p className="dashboard-page__message dashboard-page__message--success dashboard-tasks__message" role="status">
          {notice}
        </p>
      )}
      {loading && <p className="dashboard-page__state dashboard-tasks__state">Загружаем задачи…</p>}
      {!loading && loadError && (
        <div className="dashboard-page__state dashboard-page__state--error dashboard-tasks__state-error" role="alert">
          <p>Не удалось загрузить задачи: {loadError}</p>
          <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetry} type="button">Повторить</button>
        </div>
      )}
      {!loading && !loadError && !filteredTasks.length && (
        <p className="dashboard-page__state dashboard-tasks__state">
          {tasksCount ? 'По выбранным условиям задачи не найдены.' : 'Задач пока нет.'}
        </p>
      )}
      {!loading && !loadError && groupedTasks.length > 0 && (
        <div className="dashboard-page__table-scroll dashboard-tasks__table-scroll">
          <table className="dashboard-page__table dashboard-tasks__table">
            <thead>
              <tr>
                <th scope="col">Сыр</th>
                <th scope="col">Место</th>
                <th scope="col">Операция</th>
                <th scope="col">Исполнитель</th>
                <th scope="col">Статус</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>
            {groupedTasks.map(([date, dayTasks]) => (
              <tbody key={date}>
                <tr className="dashboard-tasks__day-row">
                  <th className="dashboard-tasks__day-heading" colSpan={6} scope="rowgroup">
                    {formatDateHeading(date, today)}
                  </th>
                </tr>
                {dayTasks.map((task) => {
                  const status = getStatus(task, today);
                  const canComplete = task.status === 'PENDING';
                  const cheeseBatch = task.cheeseBatch;
                  const cheeseType = cheeseBatch.cheeseType;
                  const rule = task.affinageRule;
                  const executor = task.executedBy;
                  return (
                    <tr className="dashboard-tasks__row" key={task.id}>
                      <td className="dashboard-tasks__batch">
                        <span className="dashboard-tasks__mobile-label">Сыр / партия</span>
                        <strong>{cheeseType.name}</strong>
                        <span>Партия {String(cheeseBatch.id).padStart(4, '0')}</span>
                      </td>
                      <td className="dashboard-tasks__location">
                        <span className="dashboard-tasks__mobile-label">Место</span>
                        {cheeseBatch.location || 'Не указано'}
                      </td>
                      <td className="dashboard-tasks__operation">
                        <span className="dashboard-tasks__mobile-label">Операция</span>
                        {rule.actionName}
                      </td>
                      <td className="dashboard-tasks__executor">
                        <span className="dashboard-tasks__mobile-label">Исполнитель</span>
                        {executor?.login ?? '—'}
                        {task.status === 'COMPLETED' && task.executionTime && (
                          <small>{formatDateTime(task.executionTime)}</small>
                        )}
                      </td>
                      <td className="dashboard-tasks__status-cell">
                        <span className="dashboard-tasks__mobile-label">Статус</span>
                        <span className={`dashboard-page__status dashboard-page__status--${status.className}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="dashboard-tasks__action">
                        {canComplete ? (
                          <button
                            className="dashboard-page__button dashboard-page__button--primary dashboard-tasks__complete"
                            disabled={completingId !== null}
                            onClick={() => onComplete(task)}
                            type="button"
                          >
                            {completingId === task.id ? 'Сохраняем…' : 'Выполнить'}
                          </button>
                        ) : (
                          <span className="dashboard-tasks__completed-label">
                            {task.status === 'COMPLETED' ? 'Выполнено' : '—'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            ))}
          </table>
        </div>
      )}
      {!loading && !loadError && filteredTasks.length > 0 && (
        <Pagination
          ariaLabel="Страницы задач"
          className="dashboard-tasks__pagination"
          onPageChange={onPageChange}
          page={page}
          totalPages={totalPages}
        />
      )}
    </section>
  );
}

import { Pagination } from '@/app/ui/Pagination';
import { statusLabel, statusType } from '../view-utils';

export function TodayTasksCard({
  loading,
  error,
  onRetry,
  todayTasks,
  paginatedTasks,
  cheeseBatches,
  selectedBatchId,
  onSelectBatch,
  page,
  totalPages,
  onPageChange,
  todayStr,
}) {
  return (
    <div className="dashboard-page__card dashboard-view__tasks-card">
      <h2 className="dashboard-page__card-title dashboard-view__section-title">Задачи по стеллажам</h2>
      <p className="dashboard-view__selection-hint">Нажмите на задачу, чтобы открыть паспорт сыра.</p>
      {loading ? (
        <p className="dashboard-page__state">Загружаем задачи…</p>
      ) : error ? (
        <div className="dashboard-page__state dashboard-page__state--error" role="alert">
          <p>{error}</p>
          <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetry} type="button">
            Повторить
          </button>
        </div>
      ) : (
        <>
          <div className="dashboard-page__table-scroll dashboard-view__table-scroll">
            <table className="dashboard-page__table dashboard-view__tasks-table">
              <thead>
                <tr>
                  <th>Сыр</th>
                  <th>Место</th>
                  <th>Операция</th>
                  <th>Исполнитель</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {!todayTasks.length && (
                  <tr>
                    <td className="dashboard-page__table-empty" colSpan={5}>На сегодня задач нет.</td>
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
                      aria-label={`Показать паспорт сыра: ${cheeseTypeName}, партия ${batchNumber}`}
                      className={`dashboard-view__task-row${batch?.id === selectedBatchId ? ' dashboard-view__task-row--selected' : ''}`}
                      key={task.id}
                      onClick={() => {
                        if (batch) onSelectBatch(batch.id);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          if (batch) onSelectBatch(batch.id);
                        }
                      }}
                      tabIndex={0}
                    >
                      <td className="dashboard-view__batch-number">
                        {cheeseTypeName}
                        <br />
                        Партия {batchNumber}
                      </td>
                      <td>{location}</td>
                      <td>{operation}</td>
                      <td>{assignee}</td>
                      <td>
                        <span className={`dashboard-page__status dashboard-page__status--${statusType(task.status, task.plannedDate, todayStr)}`}>
                          {statusLabel(task.status, task.plannedDate, todayStr)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {todayTasks.length > 0 && (
            <Pagination
              ariaLabel="Страницы задач на сегодня"
              className="dashboard-view__pagination"
              onPageChange={onPageChange}
              page={page}
              totalPages={totalPages}
            />
          )}
        </>
      )}
    </div>
  );
}

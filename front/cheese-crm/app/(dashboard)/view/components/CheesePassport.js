import { SearchSelect } from '@/app/ui/SearchSelect';
import { formatDateTime, formatDateValue, statusLabel, statusType } from '../view-utils';

export function CheesePassport({
  selectedBatch,
  batchOptions,
  selectedBatchId,
  onSelectBatch,
  selectedTasks,
  todayStr,
  tasksLoading = false,
  tasksError = '',
  onRetryTasks,
}) {
  const milkBatch = selectedBatch?.milkBatch;
  const supplier = milkBatch?.supplier;

  return (
    <aside aria-labelledby="cheese-passport-title" className="dashboard-page__card dashboard-view__passport-card">
      <p className="dashboard-view__passport-label" id="cheese-passport-title">Паспорт сыра</p>
      <label className="dashboard-view__passport-selector">
        <span>Партия для просмотра</span>
        <SearchSelect
          ariaLabel="Партия для просмотра"
          emptyMessage="Партии не найдены"
          onChange={(value) => onSelectBatch(value ? Number(value) : null)}
          options={batchOptions}
          placeholder="Выберите партию сыра"
          value={selectedBatch?.id ?? ''}
        />
      </label>
      {selectedBatch ? (
        <>
          <div className="dashboard-view__passport-heading">
            <h2 className="dashboard-view__passport-title">{selectedBatch.cheeseType?.name || 'Сыр'}</h2>
            <span className="dashboard-view__passport-number">№ {String(selectedBatch.id).padStart(4, '0')}</span>
          </div>
          <dl className="dashboard-view__passport-details">
            <div>
              <dt>Дата варки</dt>
              <dd>{formatDateValue(selectedBatch.productionDate)}</dd>
            </div>
            <div>
              <dt>Вес</dt>
              <dd>{selectedBatch.weight != null ? `${new Intl.NumberFormat('ru-RU').format(selectedBatch.weight)} кг` : '—'}</dd>
            </div>
            <div>
              <dt>Молочная партия</dt>
              <dd>{milkBatch ? `RAW-${milkBatch.id}` : '—'}</dd>
            </div>
            <div>
              <dt>Поставщик</dt>
              <dd>{supplier?.name || '—'}</dd>
            </div>
            <div className="dashboard-view__passport-detail--full">
              <dt>Текущее место</dt>
              <dd>{selectedBatch.location || 'Не указано'}</dd>
            </div>
          </dl>
          <section aria-labelledby="batch-history-title" className="dashboard-view__history">
            <div className="dashboard-view__history-heading">
              <h3 id="batch-history-title">Уход за партией</h3>
              <span>{selectedTasks.length}</span>
            </div>
            {tasksLoading ? (
              <p className="dashboard-page__state" aria-live="polite">Загружаем историю ухода…</p>
            ) : tasksError ? (
              <div className="dashboard-page__state dashboard-page__state--error" role="alert">
                <p>{tasksError}</p>
                {onRetryTasks && (
                  <button
                    className="dashboard-page__button dashboard-page__button--ghost"
                    onClick={onRetryTasks}
                    type="button"
                  >
                    Повторить
                  </button>
                )}
              </div>
            ) : selectedTasks.length ? (
              <ol className="dashboard-view__timeline">
                {selectedTasks.map((task) => {
                  const type = statusType(task.status, task.plannedDate, todayStr);
                  return (
                    <li
                      className={`dashboard-view__timeline-item dashboard-view__timeline-item--${type}`}
                      key={task.id}
                    >
                      <div className="dashboard-view__timeline-header">
                        <strong>{task.affinageRule?.actionName || 'Операция ухода'}</strong>
                        <span className={`dashboard-page__status dashboard-page__status--${type}`}>
                          {statusLabel(task.status, task.plannedDate, todayStr)}
                        </span>
                      </div>
                      <p className="dashboard-view__timeline-date">
                        План: {formatDateValue(task.plannedDate)}
                      </p>
                      {task.status === 'COMPLETED' && (
                        <p className="dashboard-view__timeline-meta">
                          {formatDateTime(task.executionTime)}
                          {task.executedBy?.login ? ` · ${task.executedBy.login}` : ''}
                        </p>
                      )}
                      {task.status !== 'COMPLETED' && task.executedBy?.login && (
                        <p className="dashboard-view__timeline-meta">Исполнитель: {task.executedBy.login}</p>
                      )}
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="dashboard-view__timeline-empty">Для этой партии ещё нет задач ухода.</p>
            )}
          </section>
        </>
      ) : (
        <div className="dashboard-view__passport-empty">
          <h2 className="dashboard-view__passport-title">Нет данных</h2>
          <p>Партии сыра отсутствуют. Создайте новую варку, чтобы открыть её паспорт.</p>
        </div>
      )}
    </aside>
  );
}

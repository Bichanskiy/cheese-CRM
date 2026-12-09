import { SearchSelect } from '@/app/ui/SearchSelect';
import { DatePickerInput } from '@/app/ui/DatePickerInput';

export function CreateTaskForm({
  optionsLoading,
  optionsError,
  onRetryOptions,
  employeesLoading,
  employeesError,
  onRetryEmployees,
  createError,
  createNotice,
  batchOptions,
  operationSuggestions,
  executorOptions,
  selectedBatchId,
  actionName,
  repeatDays,
  selectedExecutorId,
  plannedDate,
  creating,
  onBatchChange,
  onActionChange,
  onRepeatChange,
  onExecutorChange,
  onDateChange,
  onSubmit,
}) {
  return (
    <aside aria-labelledby="create-task-title" className="dashboard-page__card dashboard-tasks__create-card">
      <h2 className="dashboard-page__card-title" id="create-task-title">Новая задача</h2>
      {optionsLoading && <p className="dashboard-page__state dashboard-tasks__state">Загружаем партии сыра…</p>}
      {optionsError && (
        <div className="dashboard-page__state dashboard-page__state--error dashboard-tasks__state-error" role="alert">
          <p>Не удалось загрузить партии сыра: {optionsError}</p>
          <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetryOptions} type="button">Повторить</button>
        </div>
      )}
      {createError && (
        <p className="dashboard-page__message dashboard-page__message--error dashboard-tasks__form-notice" role="alert">
          {createError}
        </p>
      )}
      {createNotice && (
        <p className="dashboard-page__message dashboard-page__message--success dashboard-tasks__form-notice" role="status">
          {createNotice}
        </p>
      )}
      <form className="dashboard-tasks__form-fields" onSubmit={onSubmit}>
        <label>
          <span>Партия сыра</span>
          <SearchSelect
            emptyMessage="Партий сыра пока нет"
            name="cheeseBatchId"
            onChange={onBatchChange}
            options={batchOptions}
            placeholder="Выберите партию"
            required
            value={selectedBatchId}
          />
        </label>
        <label>
          <span>Операция</span>
          <input
            autoComplete="off"
            list="create-task-operation-suggestions"
            maxLength={255}
            name="actionName"
            onChange={(event) => onActionChange(event.target.value)}
            placeholder="Например, переворот сыра"
            required
            value={actionName}
          />
        </label>
        <datalist id="create-task-operation-suggestions">
          {operationSuggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <label>
          <span>Плановая дата</span>
          <DatePickerInput
            name="plannedDate"
            onChange={(event) => onDateChange(event.target.value)}
            required
            value={plannedDate}
          />
        </label>
        <label>
          <span>Повторять через (дней)</span>
          <input
            max={3650}
            min={1}
            name="repeatDays"
            onChange={(event) => onRepeatChange(event.target.value)}
            required
            step={1}
            type="number"
            value={repeatDays}
          />
        </label>
        {employeesError && (
          <div className="dashboard-page__state dashboard-page__state--error dashboard-tasks__state-error" role="alert">
            <p>Не удалось загрузить список сотрудников: {employeesError}</p>
            <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetryEmployees} type="button">Повторить</button>
          </div>
        )}
        <label>
          <span>Исполнитель</span>
          <SearchSelect
            disabled={employeesLoading || !!employeesError}
            emptyMessage={employeesLoading ? 'Загружаем сотрудников…' : 'Сотрудников пока нет'}
            name="executedById"
            onChange={onExecutorChange}
            options={[{ id: '', name: 'Не назначать' }, ...executorOptions]}
            placeholder={employeesLoading ? 'Загружаем сотрудников…' : 'Не назначать'}
            value={selectedExecutorId}
          />
        </label>
        <p className="dashboard-tasks__form-hint">
          Операция и повторение задаются вручную. Новая задача появится в списке со статусом «Ожидает».
        </p>
        <button
          className="dashboard-page__button dashboard-page__button--primary dashboard-tasks__create-button"
          disabled={creating || optionsLoading || !!optionsError || employeesLoading || !!employeesError || !selectedBatchId || !actionName.trim() || !plannedDate || !(Number(repeatDays) >= 1)}
          type="submit"
        >
          {creating ? 'Создаём…' : 'Создать задачу'}
        </button>
      </form>
    </aside>
  );
}

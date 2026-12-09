import { SearchSelect } from '@/app/ui/SearchSelect';

export function CreateAffinageRuleForm({
  cheeseTypeOptions,
  cheeseTypesLoading,
  cheeseTypesError,
  onRetryCheeseTypes,
  selectedCheeseTypeId,
  actionName,
  repeatDays,
  creating,
  createError,
  createNotice,
  onCheeseTypeChange,
  onActionChange,
  onRepeatChange,
  onSubmit,
}) {
  return (
    <aside aria-labelledby="create-affinage-rule-title" className="dashboard-page__card dashboard-tasks__create-card">
      <h2 className="dashboard-page__card-title" id="create-affinage-rule-title">Новое правило для вида сыра</h2>
      {cheeseTypesLoading && <p className="dashboard-page__state dashboard-tasks__state">Загружаем виды сыра…</p>}
      {cheeseTypesError && (
        <div className="dashboard-page__state dashboard-page__state--error dashboard-tasks__state-error" role="alert">
          <p>Не удалось загрузить виды сыра: {cheeseTypesError}</p>
          <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetryCheeseTypes} type="button">
            Повторить
          </button>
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
          <span>Вид сыра</span>
          <SearchSelect
            disabled={cheeseTypesLoading || !!cheeseTypesError}
            emptyMessage={cheeseTypesLoading ? 'Загружаем виды сыра…' : 'Видов сыра пока нет'}
            name="cheeseTypeId"
            onChange={onCheeseTypeChange}
            options={cheeseTypeOptions}
            placeholder={cheeseTypesLoading ? 'Загружаем виды сыра…' : 'Выберите вид сыра'}
            required
            value={selectedCheeseTypeId}
          />
        </label>
        <label>
          <span>Операция</span>
          <input
            maxLength={255}
            onChange={(event) => onActionChange(event.target.value)}
            placeholder="Например, переворот сыра"
            required
            value={actionName}
          />
        </label>
        <label>
          <span>Повторять каждые (дней)</span>
          <input
            max={3650}
            min={1}
            onChange={(event) => onRepeatChange(event.target.value)}
            required
            step={1}
            type="number"
            value={repeatDays}
          />
        </label>
        <p className="dashboard-tasks__form-hint">
          Для новой партии backend создаст отдельную задачу со сроком от даты производства. После выполнения следующая задача создаётся только для этой партии. Уже существующим партиям новое правило автоматически задачу не добавит.
        </p>
        <button
          className="dashboard-page__button dashboard-page__button--primary dashboard-tasks__create-button"
          disabled={creating || cheeseTypesLoading || !!cheeseTypesError || !selectedCheeseTypeId || !actionName.trim() || !(Number(repeatDays) >= 1)}
          type="submit"
        >
          {creating ? 'Создаём…' : 'Добавить правило'}
        </button>
      </form>
    </aside>
  );
}

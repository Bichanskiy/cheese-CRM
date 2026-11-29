export function BatchFilters({
  filterDateFrom,
  filterDateTo,
  onDateFromChange,
  onDateToChange,
  onReset,
}) {
  const hasFilters = Boolean(filterDateFrom || filterDateTo);

  return (
    <div className="dashboard-page__filters">
      <label className="dashboard-page__filter">
        <span>Дата варки с</span>
        <input
          className="dashboard-page__control"
          onChange={(event) => onDateFromChange(event.target.value)}
          type="date"
          value={filterDateFrom}
        />
      </label>
      <label className="dashboard-page__filter">
        <span>Дата варки по</span>
        <input
          className="dashboard-page__control"
          onChange={(event) => onDateToChange(event.target.value)}
          type="date"
          value={filterDateTo}
        />
      </label>
      {hasFilters && (
        <button
          className="dashboard-page__button dashboard-page__button--ghost"
          onClick={onReset}
          type="button"
        >
          Сбросить
        </button>
      )}
    </div>
  );
}

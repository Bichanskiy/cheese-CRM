import { DatePickerInput } from "@/app/ui/DatePickerInput";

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
        <DatePickerInput
          className="dashboard-page__control"
          onChange={(event) => onDateFromChange(event.target.value)}
          value={filterDateFrom}
        />
      </label>
      <label className="dashboard-page__filter">
        <span>Дата варки по</span>
        <DatePickerInput
          className="dashboard-page__control"
          onChange={(event) => onDateToChange(event.target.value)}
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

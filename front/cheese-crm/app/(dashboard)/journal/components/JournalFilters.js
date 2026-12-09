import { SearchSelect } from "@/app/ui/SearchSelect";
import { DatePickerInput } from "@/app/ui/DatePickerInput";

export function JournalFilters({
  filterDateFrom,
  filterDateTo,
  filterSupplierId,
  suppliers,
  onDateFromChange,
  onDateToChange,
  onSupplierChange,
  onReset,
}) {
  const hasFilters = Boolean(filterDateFrom || filterDateTo || filterSupplierId);

  return (
    <div className="dashboard-page__filters">
      <label className="dashboard-page__filter">
        <span>Дата приёмки с</span>
        <DatePickerInput
          className="dashboard-page__control"
          onChange={(event) => onDateFromChange(event.target.value)}
          value={filterDateFrom}
        />
      </label>
      <label className="dashboard-page__filter">
        <span>Дата приёмки по</span>
        <DatePickerInput
          className="dashboard-page__control"
          onChange={(event) => onDateToChange(event.target.value)}
          value={filterDateTo}
        />
      </label>
      <label className="dashboard-page__filter">
        <span>Поставщик</span>
        <SearchSelect
          options={[
            { id: '', name: 'Все поставщики' },
            ...suppliers.map((supplier) => ({ id: supplier.id, name: supplier.name })),
          ]}
          onChange={onSupplierChange}
          placeholder="Все поставщики"
          value={filterSupplierId}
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

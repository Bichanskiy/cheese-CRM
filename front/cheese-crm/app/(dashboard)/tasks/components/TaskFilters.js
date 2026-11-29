import { SearchSelect } from '@/app/ui/SearchSelect';

export function TaskFilters({
  cameras,
  operations,
  executors,
  filterCamera,
  filterOperation,
  filterExecutor,
  sortDirection,
  onCameraChange,
  onOperationChange,
  onExecutorChange,
  onSortChange,
  onReset,
}) {
  return (
    <div className="dashboard-page__card dashboard-tasks__filters-card">
      <label className="dashboard-page__filter dashboard-tasks__filter">
        <span>Камера</span>
        <SearchSelect
          onChange={onCameraChange}
          options={[{ id: '', name: 'Все камеры' }, ...cameras.map((camera) => ({ id: camera, name: camera }))]}
          placeholder="Все камеры"
          value={filterCamera}
        />
      </label>
      <label className="dashboard-page__filter dashboard-tasks__filter">
        <span>Операция</span>
        <SearchSelect
          onChange={onOperationChange}
          options={[{ id: '', name: 'Все операции' }, ...operations.map((operation) => ({ id: operation, name: operation }))]}
          placeholder="Все операции"
          value={filterOperation}
        />
      </label>
      <label className="dashboard-page__filter dashboard-tasks__filter">
        <span>Исполнитель</span>
        <SearchSelect
          onChange={onExecutorChange}
          options={[{ id: '', name: 'Все' }, ...executors.map((executor) => ({ id: executor, name: executor }))]}
          placeholder="Все исполнители"
          value={filterExecutor}
        />
      </label>
      <label className="dashboard-page__filter dashboard-tasks__filter dashboard-tasks__sort">
        <span>Сортировка по дате</span>
        <SearchSelect
          onChange={onSortChange}
          options={[
            { id: 'asc', name: 'Сначала ранние' },
            { id: 'desc', name: 'Сначала поздние' },
          ]}
          placeholder="Порядок сортировки"
          value={sortDirection}
        />
      </label>
      {(filterCamera || filterOperation || filterExecutor) && (
        <button className="dashboard-page__button dashboard-page__button--ghost dashboard-tasks__reset" onClick={onReset} type="button">
          Сбросить
        </button>
      )}
    </div>
  );
}

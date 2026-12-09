export function BatchTable({ batches, onEdit, onSelectBatch, selectedBatchId }) {
  return (
    <div className="dashboard-page__table-scroll">
      <table className="dashboard-page__table dashboard-batch__table">
        <thead>
          <tr>
            <th scope="col">ID партии</th>
            <th scope="col">Дата варки</th>
            <th scope="col">Тип сыра</th>
            <th scope="col">Партия молока</th>
            <th scope="col">Вес, кг</th>
            <th scope="col">Место хранения</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>
        <tbody>
          {!batches.length && (
            <tr>
              <td className="dashboard-page__table-empty" colSpan={7}>
                По выбранным условиям партии не найдены.
              </td>
            </tr>
          )}
          {batches.map((batch) => (
            <tr
              aria-label={`Выбрать партию сыра №${batch.id}`}
              className={`dashboard-view__task-row${selectedBatchId === batch.id ? ' dashboard-view__task-row--selected' : ''}`}
              key={batch.id}
              onClick={() => onSelectBatch(batch.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSelectBatch(batch.id);
                }
              }}
              tabIndex={0}
            >
              <td><strong>{batch.id}</strong></td>
              <td>{batch.productionDate}</td>
              <td>{batch.cheeseType.name}</td>
              <td>{`RAW-${batch.milkBatch.id}`}</td>
              <td>{batch.weight !== null ? batch.weight.toFixed(2) : '—'}</td>
              <td>{batch.location || '—'}</td>
              <td>
                <button
                  className="dashboard-page__button dashboard-page__button--secondary"
                  onClick={() => onEdit(batch)}
                  type="button"
                >
                  Изменить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function formatBatchDateTime(value) {
  const date = new Date(value);
  const day = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
  return `${day} ${time}`;
}

function cell(value, digits) {
  return value !== null ? value.toFixed(digits) : '—';
}

export function JournalTable({ batches, onEdit }) {
  return (
    <div className="dashboard-page__table-scroll">
      <table className="dashboard-page__table dashboard-journal__table">
        <thead>
          <tr>
            <th scope="col">ID партии</th>
            <th scope="col">Дата приёмки</th>
            <th scope="col">Поставщик</th>
            <th scope="col">Объём, л</th>
            <th scope="col">Температура, °C</th>
            <th scope="col">Жирность, %</th>
            <th scope="col">Белок, %</th>
            <th scope="col">Кислотность, °Т</th>
            <th scope="col">Действия</th>
          </tr>
        </thead>
        <tbody>
          {!batches.length && (
            <tr>
              <td className="dashboard-page__table-empty" colSpan={9}>
                По выбранным условиям партии не найдены.
              </td>
            </tr>
          )}
          {batches.map((batch) => (
            <tr key={batch.id}>
              <td><strong>{`RAW-${batch.id}`}</strong></td>
              <td>{formatBatchDateTime(batch.acceptanceDate)}</td>
              <td>{batch.supplier.name}</td>
              <td>{batch.volume.toFixed(2)}</td>
              <td>{cell(batch.temperature, 1)}</td>
              <td>{cell(batch.fatPercentage, 2)}</td>
              <td>{cell(batch.proteinPercentage, 2)}</td>
              <td>{cell(batch.acidity, 2)}</td>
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

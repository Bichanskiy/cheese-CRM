export function BatchTable({ batches }) {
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
          </tr>
        </thead>
        <tbody>
          {!batches.length && (
            <tr>
              <td className="dashboard-page__table-empty" colSpan={6}>
                По выбранным условиям партии не найдены.
              </td>
            </tr>
          )}
          {batches.map((batch) => (
            <tr key={batch.id}>
              <td><strong>{batch.id}</strong></td>
              <td>{batch.productionDate}</td>
              <td>{batch.cheeseType.name}</td>
              <td>{`RAW-${batch.milkBatch.id}`}</td>
              <td>{batch.weight !== null ? batch.weight.toFixed(2) : '—'}</td>
              <td>{batch.location || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

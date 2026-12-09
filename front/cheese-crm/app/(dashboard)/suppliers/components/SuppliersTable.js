export function SuppliersTable({ suppliers, actionLoading, onDelete, onEdit }) {
  return (
    <div className="dashboard-page__table-scroll">
      <table className="dashboard-page__table">
        <thead><tr><th>ID</th><th>Название</th><th>Действия</th></tr></thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier.id}>
              <td>{supplier.id}</td>
              <td><strong>{supplier.name}</strong></td>
              <td>
                <button
                  className="dashboard-page__button dashboard-page__button--secondary"
                  disabled={actionLoading}
                  onClick={() => onEdit(supplier)}
                  type="button"
                >
                  Изменить
                </button>{' '}
                <button
                  className="dashboard-page__button dashboard-page__button--danger"
                  disabled={actionLoading}
                  onClick={() => onDelete(supplier)}
                  type="button"
                >
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

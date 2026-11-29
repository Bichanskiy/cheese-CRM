export function SupplierForm({ name, onNameChange, onSubmit, actionLoading }) {
  return (
    <form className="dashboard-page__filters" onSubmit={onSubmit}>
      <label className="dashboard-page__filter">
        <span>Название поставщика</span>
        <input
          className="dashboard-page__control"
          maxLength={255}
          name="name"
          onChange={(event) => onNameChange(event.target.value)}
          placeholder="Например, Ферма «Утреннее молоко»"
          required
          value={name}
        />
      </label>
      <button className="dashboard-page__button dashboard-page__button--primary" disabled={actionLoading} type="submit">
        Добавить
      </button>
    </form>
  );
}

export function RulesCard({
  rulesLoading,
  rulesLoadError,
  onRetry,
  sortedRules,
  paginatedRules,
  rulesPage,
  totalRulesPages,
  pageSize,
  onPageChange,
}) {
  return (
    <section aria-label="Правила аффинажа" className="dashboard-page__card dashboard-tasks__list-card">
      {rulesLoading && <p className="dashboard-page__state dashboard-tasks__state">Загружаем правила аффинажа…</p>}
      {!rulesLoading && rulesLoadError && (
        <div className="dashboard-page__state dashboard-page__state--error dashboard-tasks__state-error" role="alert">
          <p>Не удалось загрузить правила аффинажа: {rulesLoadError}</p>
          <button className="dashboard-page__button dashboard-page__button--ghost" onClick={onRetry} type="button">Повторить</button>
        </div>
      )}
      {!rulesLoading && !rulesLoadError && !sortedRules.length && (
        <p className="dashboard-page__state dashboard-tasks__state">Правил аффинажа пока нет.</p>
      )}
      {!rulesLoading && !rulesLoadError && paginatedRules.length > 0 && (
        <>
          <div className="dashboard-page__table-scroll dashboard-tasks__table-scroll">
            <table className="dashboard-page__table dashboard-tasks__table dashboard-tasks__rules-table">
              <thead>
                <tr>
                  <th scope="col">ID правила</th>
                  <th scope="col">Тип сыра</th>
                  <th scope="col">Операция</th>
                  <th scope="col">Повторять каждые</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRules.map((rule) => (
                  <tr className="dashboard-tasks__row" key={rule.id}>
                    <td>
                      <span className="dashboard-tasks__mobile-label">ID правила</span>
                      {rule.id}
                    </td>
                    <td>
                      <span className="dashboard-tasks__mobile-label">Тип сыра</span>
                      {rule.cheeseType.name}
                    </td>
                    <td>
                      <span className="dashboard-tasks__mobile-label">Операция</span>
                      {rule.actionName}
                    </td>
                    <td>
                      <span className="dashboard-tasks__mobile-label">Повторять каждые</span>
                      {rule.repeat} {rule.repeat === 1 ? 'день' : 'дней'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <nav aria-label="Страницы правил аффинажа" className="dashboard-page__pagination dashboard-tasks__pagination">
            <span className="dashboard-tasks__pagination-summary">
              Показано {(rulesPage - 1) * pageSize + 1}–{Math.min(rulesPage * pageSize, sortedRules.length)} из {sortedRules.length}
            </span>
            <button
              className="dashboard-page__button dashboard-page__button--secondary"
              disabled={rulesPage === 1}
              onClick={() => onPageChange(Math.max(1, rulesPage - 1))}
              type="button"
            >
              Назад
            </button>
            <span>Страница {rulesPage} из {totalRulesPages}</span>
            <button
              className="dashboard-page__button dashboard-page__button--primary"
              disabled={rulesPage === totalRulesPages}
              onClick={() => onPageChange(Math.min(totalRulesPages, rulesPage + 1))}
              type="button"
            >
              Вперёд
            </button>
          </nav>
        </>
      )}
    </section>
  );
}

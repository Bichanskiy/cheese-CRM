export function Pagination({ page, totalPages, onPageChange, ariaLabel, className = "" }) {
  const headerClass = ["dashboard-page__pagination", className].filter(Boolean).join(" ");

  return (
    <nav aria-label={ariaLabel} className={headerClass}>
      <button
        className="dashboard-page__button dashboard-page__button--secondary"
        disabled={page <= 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        type="button"
      >
        Назад
      </button>
      <span>Страница {page} из {totalPages}</span>
      <button
        className="dashboard-page__button dashboard-page__button--primary"
        disabled={page >= totalPages}
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        type="button"
      >
        Вперёд
      </button>
    </nav>
  );
}

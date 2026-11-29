export function ReportBar({ completedCount, totalTasks, canSubmit, submitting, loading, loadError, onSubmit }) {
  return (
    <footer className="employee-page__report-bar">
      <div className="employee-page__report-content">
        <p aria-live="polite" className="employee-page__progress">
          Отмечено {completedCount} из {totalTasks}
        </p>
        <button
          className="dashboard-page__button dashboard-page__button--primary employee-page__submit"
          disabled={!canSubmit || submitting || loading || Boolean(loadError)}
          onClick={onSubmit}
          type="button"
        >
          {submitting ? 'Отправляем отчёт…' : 'Отправить отчёт'}
        </button>
      </div>
    </footer>
  );
}

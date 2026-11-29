export function ViewStatistics({ todayCount, completedCount, overdueCount, batchCount }) {
  return (
    <section aria-label="Сводка за сегодня" className="dashboard-view__statistics">
      <article className="dashboard-page__card dashboard-view__statistic-card">
        <p className="dashboard-view__statistic-key">Задач на сегодня</p>
        <p className="dashboard-view__statistic-value">{todayCount}</p>
      </article>
      <article className="dashboard-page__card dashboard-view__statistic-card">
        <p className="dashboard-view__statistic-key">Выполнено</p>
        <p className="dashboard-view__statistic-value dashboard-view__statistic-value--complete">{completedCount}</p>
      </article>
      <article className="dashboard-page__card dashboard-view__statistic-card">
        <p className="dashboard-view__statistic-key">Просрочено</p>
        <p className="dashboard-view__statistic-value dashboard-view__statistic-value--overdue">{overdueCount}</p>
      </article>
      <article className="dashboard-page__card dashboard-view__statistic-card">
        <p className="dashboard-view__statistic-key">Партий в камерах</p>
        <p className="dashboard-view__statistic-value">{batchCount}</p>
      </article>
    </section>
  );
}

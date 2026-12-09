const tabs = [
  ['week', 'Список задач'],
  ['overdue', 'Просрочено'],
  ['completed', 'Выполнено'],
  ['rules', 'Правила аффинажа'],
];

export function TasksHeader({ activeTab, tabCounts, onChangeTab }) {
  return (
    <header className="dashboard-page__header dashboard-tasks__header">
      <div>
        <p className="dashboard-page__eyebrow dashboard-tasks__header-hint">Планирование и выполнение</p>
        <h1 className="dashboard-page__title dashboard-tasks__title">Задачи аффинажа</h1>
      </div>
      <div aria-label="Период и статус задач" className="dashboard-tasks__tabs" role="tablist">
        {tabs.map(([tab, label]) => (
          <button
            aria-selected={activeTab === tab}
            className={`dashboard-tasks__tab${activeTab === tab ? ' dashboard-tasks__tab_active' : ''}`}
            key={tab}
            onClick={() => onChangeTab(tab)}
            role="tab"
            type="button"
          >
            {label}
            <span>{tabCounts[tab]}</span>
          </button>
        ))}
      </div>
    </header>
  );
}

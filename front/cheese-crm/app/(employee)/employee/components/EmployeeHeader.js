import { formatShiftDate } from '../employee-utils';

export function EmployeeHeader({ date, location }) {
  const eyebrow = `Рабочее место · ${formatShiftDate(date)}${location ? ` · ${location}` : ''}`;

  return (
    <header className="employee-page__hero">
      <div className="employee-page__hero-content">
        <p className="dashboard-page__eyebrow employee-page__eyebrow">{eyebrow}</p>
        <h1 className="dashboard-page__title employee-page__title">Сменное задание</h1>
      </div>
    </header>
  );
}

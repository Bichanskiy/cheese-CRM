import { PageHeader } from '@/app/ui/PageHeader';

export function ViewHeader({ today, onAcceptMilk, onNewCook }) {
  return (
    <PageHeader
      actions={(
        <>
          <button
            className="dashboard-page__button dashboard-page__button--secondary dashboard-view__accept-batch"
            onClick={onAcceptMilk}
            type="button"
          >
            Принять молоко
          </button>
          <button
            className="dashboard-page__button dashboard-page__button--primary dashboard-view__new-cook"
            onClick={onNewCook}
            type="button"
          >
            Новая варка
          </button>
        </>
      )}
      actionsClassName="dashboard-view__actions"
      className="dashboard-view__header"
      eyebrow={today || ' '}
      eyebrowClassName="dashboard-view__date"
      title="Сегодня в камерах"
      titleClassName="dashboard-view__title"
    />
  );
}

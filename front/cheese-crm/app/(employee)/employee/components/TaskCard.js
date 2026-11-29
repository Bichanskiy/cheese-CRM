export function TaskCard({ task, checked, comment, submitting, onToggle, onCommentChange }) {
  const batch = String(task.cheeseBatch.id).padStart(4, '0');

  return (
    <article className={`dashboard-page__card employee-page__task-card${checked ? ' employee-page__task-card--checked' : ''}`}>
      <div className="employee-page__task-main">
        <label className="employee-page__task-check">
          <input
            checked={checked}
            disabled={submitting}
            onChange={() => onToggle(task.id)}
            type="checkbox"
          />
          <span aria-hidden="true" className="employee-page__checkmark">✓</span>
          <span className="employee-page__visually-hidden">
            Отметить задачу «{task.affinageRule.actionName}», партия {batch}
          </span>
        </label>
        <div className="employee-page__task-details">
          <p className="employee-page__batch">Партия {batch}</p>
          <p className="employee-page__cheese">{task.cheeseBatch.cheeseType.name}</p>
        </div>
      </div>
      <p className="employee-page__task-action">{task.affinageRule.actionName}</p>
      <label className="employee-page__comment">
        <span>Комментарий <span className="employee-page__optional">(необязательно)</span></span>
        <textarea
          disabled={submitting}
          maxLength={500}
          onChange={(event) => onCommentChange(task.id, event.target.value)}
          placeholder="Добавьте заметку к задаче"
          rows={2}
          value={comment ?? ''}
        />
        <small className="employee-page__comment-hint">Текущий API не сохраняет комментарии</small>
      </label>
    </article>
  );
}

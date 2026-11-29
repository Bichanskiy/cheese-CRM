import { getTaskCountLabel } from '../employee-utils';
import { TaskCard } from './TaskCard';

export function LocationGroup({ group, checkedTaskIds, comments, submitting, onToggleTask, onUpdateComment }) {
  return (
    <section aria-label={group.location} className="employee-page__location-group" key={group.location}>
      <div className="employee-page__group-heading">
        <div>
          <p>Место хранения</p>
          <h2>{group.location}</h2>
        </div>
        <span className="employee-page__group-count">
          {group.tasks.length} {getTaskCountLabel(group.tasks.length)}
        </span>
      </div>
      <div className="employee-page__task-list">
        {group.tasks.map((task) => (
          <TaskCard
            checked={checkedTaskIds.has(task.id)}
            comment={comments[task.id]}
            key={task.id}
            onCommentChange={onUpdateComment}
            onToggle={onToggleTask}
            submitting={submitting}
            task={task}
          />
        ))}
      </div>
    </section>
  );
}

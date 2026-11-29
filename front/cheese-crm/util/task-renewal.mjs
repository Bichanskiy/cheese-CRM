export function validateTaskRenewal({
  previousTasks,
  updatedTasks,
  originalTask,
  expectedDate,
}) {
  const previousTaskIds = new Set(previousTasks.map((task) => task.id));
  const completedTask = updatedTasks.find((task) => task.id === originalTask.id);

  if (completedTask?.status !== 'COMPLETED') {
    return {
      ok: false,
      code: 'NOT_COMPLETED',
      message: `API не подтвердило выполнение задачи №${originalTask.id}.`,
    };
  }

  const nextTask = updatedTasks.find((task) => (
    !previousTaskIds.has(task.id)
    && task.cheeseBatch.id === originalTask.cheeseBatch.id
    && task.affinageRule.id === originalTask.affinageRule.id
  ));

  if (!nextTask) {
    return {
      ok: false,
      code: 'NEXT_TASK_MISSING',
      message: `Задача №${originalTask.id} выполнена, но следующая задача по правилу не создана.`,
    };
  }

  if (nextTask.status !== 'PENDING') {
    return {
      ok: false,
      code: 'INVALID_NEXT_STATUS',
      message: `Следующая задача №${nextTask.id} создана со статусом ${nextTask.status} вместо PENDING.`,
      nextTask,
    };
  }

  if (nextTask.plannedDate !== expectedDate) {
    return {
      ok: false,
      code: 'INVALID_NEXT_DATE',
      message: `Следующая задача №${nextTask.id} создана на ${nextTask.plannedDate} вместо ${expectedDate}.`,
      nextTask,
    };
  }

  return { ok: true, code: 'OK', nextTask };
}

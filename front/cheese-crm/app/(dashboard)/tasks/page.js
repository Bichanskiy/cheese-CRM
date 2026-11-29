'use client';

import { useTasksPage } from './useTasksPage';
import { TasksPageView } from './components/TasksPageView';
import '@/app/styles/dashboard-common.css';
import '@/app/styles/dashboard-tasks.css';

export default function Tasks() {
  const vm = useTasksPage();
  return <TasksPageView vm={vm} />;
}

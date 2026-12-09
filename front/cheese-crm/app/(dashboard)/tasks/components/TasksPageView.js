import { TasksHeader } from './TasksHeader';
import { TaskFilters } from './TaskFilters';
import { RulesCard } from './RulesCard';
import { TasksListCard } from './TasksListCard';
import { CreateTaskForm } from './CreateTaskForm';

export function TasksPageView({ vm }) {
  return (
    <main className="dashboard-page dashboard-tasks__wrapper">
      <TasksHeader activeTab={vm.activeTab} onChangeTab={vm.changeTab} tabCounts={vm.tabCounts} />
      <div className="dashboard-tasks__columns">
        <section aria-label="Список задач" className="dashboard-tasks__main-column">
          {vm.activeTab !== 'rules' && (
            <TaskFilters
              cameras={vm.cameras}
              executors={vm.executors}
              filterCamera={vm.filterCamera}
              filterExecutor={vm.filterExecutor}
              filterOperation={vm.filterOperation}
              onCameraChange={(value) => {
                vm.setFilterCamera(value);
                vm.setPage(1);
              }}
              onExecutorChange={(value) => {
                vm.setFilterExecutor(value);
                vm.setPage(1);
              }}
              onOperationChange={(value) => {
                vm.setFilterOperation(value);
                vm.setPage(1);
              }}
              onReset={vm.resetFilters}
              onSortChange={(value) => {
                vm.setSortDirection(value);
                vm.setPage(1);
              }}
              operations={vm.operations}
              sortDirection={vm.sortDirection}
            />
          )}
          {vm.activeTab === 'rules' ? (
            <RulesCard
              onPageChange={vm.setRulesPage}
              onRetry={vm.reloadRules}
              onDelete={vm.handleDeleteRule}
              onEdit={vm.startEditingRule}
              onCloseEdit={vm.closeEditingRule}
              onSaveEdit={vm.handleUpdateRule}
              editingRule={vm.editingRule}
              rulesEditError={vm.rulesEditError}
              savingRule={vm.savingRule}
              deleteError={vm.rulesActionError}
              deleteNotice={vm.rulesNotice}
              deletingRuleId={vm.deletingRuleId}
              pageSize={vm.pageSize}
              paginatedRules={vm.paginatedRules}
              rulesLoadError={vm.rulesLoadError}
              rulesLoading={vm.rulesLoading}
              rulesPage={vm.rulesPage}
              sortedRules={vm.sortedRules}
              totalRulesPages={vm.totalRulesPages}
            />
          ) : (
            <TasksListCard
              actionError={vm.actionError}
              completingId={vm.completingId}
              filteredTasks={vm.filteredTasks}
              groupedTasks={vm.groupedTasks}
              loadError={vm.loadError}
              loading={vm.loading}
              notice={vm.notice}
              onComplete={vm.handleComplete}
              onPageChange={vm.setPage}
              onRetry={vm.reloadTasks}
              page={vm.page}
              tasksCount={vm.tasks.length}
              today={vm.today}
              totalPages={vm.totalPages}
            />
          )}
        </section>
        <CreateTaskForm
          actionName={vm.actionName}
          batchOptions={vm.batchOptions}
          createError={vm.createError}
          createNotice={vm.createNotice}
          creating={vm.creating}
          employeesError={vm.employeesError}
          employeesLoading={vm.employeesLoading}
          executorOptions={vm.executorOptions}
          onActionChange={vm.setActionName}
          onBatchChange={vm.setSelectedBatchId}
          onDateChange={vm.setPlannedDate}
          onExecutorChange={vm.setSelectedExecutorId}
          onRepeatChange={vm.setRepeatDays}
          onRetryOptions={vm.reloadCreateOptions}
          onRetryEmployees={vm.reloadEmployees}
          onSubmit={vm.handleCreateTask}
          operationSuggestions={vm.operationSuggestions}
          optionsError={vm.optionsError}
          optionsLoading={vm.optionsLoading}
          plannedDate={vm.plannedDate}
          repeatDays={vm.repeatDays}
          selectedBatchId={vm.selectedBatchId}
          selectedExecutorId={vm.selectedExecutorId}
        />
      </div>
    </main>
  );
}

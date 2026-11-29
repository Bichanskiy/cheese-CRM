import { useCallback, useEffect, useMemo, useState } from "react";
import { addTask, completeTask, fetchTasks } from "@/util/requests/tasks";
import { fetchAffinageRules } from "@/util/requests/affinageRules";
import { fetchCheeseBatches } from "@/util/requests/cheeseBatches";
import { validateTaskRenewal } from "@/util/task-renewal.mjs";
import { addDays, formatDateHeading, getCamera, localDate, matchesTab, weekDays } from "./tasks-utils";

export function useTasksPage() {
  const [tasks, setTasks] = useState([]);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [rulesLoading, setRulesLoading] = useState(true);
  const [rulesLoadError, setRulesLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [completingId, setCompletingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [rulesReloadKey, setRulesReloadKey] = useState(0);
  const [cheeseBatches, setCheeseBatches] = useState([]);
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [optionsError, setOptionsError] = useState("");
  const [optionsReloadKey, setOptionsReloadKey] = useState(0);
  const [selectedBatchId, setSelectedBatchId] = useState("");
  const [actionName, setActionName] = useState("");
  const [repeatDays, setRepeatDays] = useState("1");
  const [selectedExecutorId, setSelectedExecutorId] = useState("");
  const [plannedDate, setPlannedDate] = useState(() => localDate(new Date()));
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");
  const [createNotice, setCreateNotice] = useState("");
  const [activeTab, setActiveTab] = useState("week");
  const [filterCamera, setFilterCamera] = useState("");
  const [filterOperation, setFilterOperation] = useState("");
  const [filterExecutor, setFilterExecutor] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [page, setPage] = useState(1);
  const [rulesPage, setRulesPage] = useState(1);
  const pageSize = 10;

  const today = localDate(new Date());
  const weekEnd = addDays(today, weekDays);
  const reloadTasks = useCallback(() => setReloadKey((key) => key + 1), []);
  const reloadRules = useCallback(() => setRulesReloadKey((key) => key + 1), []);
  const reloadCreateOptions = useCallback(() => setOptionsReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setLoadError("");
      try {
        const result = await fetchTasks();
        if (active) setTasks(result);
      } catch (error) {
        if (active) {
          setLoadError(error instanceof Error ? error.message : "Не удалось загрузить задачи.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    let active = true;

    async function loadRules() {
      setRulesLoading(true);
      setRulesLoadError("");
      try {
        const result = await fetchAffinageRules();
        if (active) setRules(result);
      } catch (error) {
        if (active) {
          setRulesLoadError(error instanceof Error ? error.message : "Не удалось загрузить правила аффинажа.");
        }
      } finally {
        if (active) setRulesLoading(false);
      }
    }

    loadRules();
    return () => {
      active = false;
    };
  }, [rulesReloadKey]);

  useEffect(() => {
    let active = true;

    async function loadCreateOptions() {
      setOptionsLoading(true);
      setOptionsError("");
      try {
        const result = await fetchCheeseBatches();
        if (active) setCheeseBatches(result);
      } catch (error) {
        if (active) {
          setOptionsError(error instanceof Error ? error.message : "Не удалось загрузить партии сыра.");
        }
      } finally {
        if (active) setOptionsLoading(false);
      }
    }

    loadCreateOptions();
    return () => {
      active = false;
    };
  }, [optionsReloadKey]);

  const cameras = useMemo(
    () => [...new Set(tasks.map((task) => getCamera(task.cheeseBatch.location)))].sort(),
    [tasks],
  );
  const operations = useMemo(
    () => [...new Set(tasks.map((task) => task.affinageRule.actionName))].sort(),
    [tasks],
  );
  const executors = useMemo(
    () => [...new Set(tasks.map((task) => task.executedBy?.login).filter(Boolean))].sort(),
    [tasks],
  );
  const executorOptions = useMemo(() => {
    const byId = new Map();
    tasks.forEach((task) => {
      const user = task.executedBy;
      if (user?.id) byId.set(user.id, { id: user.id, name: user.login });
    });
    return [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, "ru"));
  }, [tasks]);
  const batchOptions = useMemo(
    () => [...cheeseBatches]
      .sort((a, b) => b.id - a.id)
      .map((batch) => ({
        id: batch.id,
        name: `${batch.cheeseType.name} · партия ${String(batch.id).padStart(4, "0")} · ${batch.location || "без места"}`,
      })),
    [cheeseBatches],
  );
  const selectedBatch = useMemo(
    () => cheeseBatches.find((batch) => String(batch.id) === String(selectedBatchId)),
    [cheeseBatches, selectedBatchId],
  );
  const operationSuggestions = useMemo(
    () => [...new Set(
      rules
        .filter((rule) => !selectedBatch || rule.cheeseType.id === selectedBatch.cheeseType.id)
        .map((rule) => rule.actionName),
    )].sort((a, b) => a.localeCompare(b, "ru")),
    [rules, selectedBatch],
  );

  const filteredTasks = useMemo(() => tasks
    .filter((task) => matchesTab(task, activeTab, today, weekEnd))
    .filter((task) => !filterCamera || getCamera(task.cheeseBatch.location) === filterCamera)
    .filter((task) => !filterOperation || task.affinageRule.actionName === filterOperation)
    .filter((task) => !filterExecutor || task.executedBy?.login === filterExecutor)
    .sort((a, b) => {
      const dateOrder = a.plannedDate.localeCompare(b.plannedDate) * (sortDirection === "desc" ? 1 : -1);
      return dateOrder || a.id - b.id;
    }),
  [tasks, activeTab, today, weekEnd, filterCamera, filterOperation, filterExecutor, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const sortedRules = useMemo(
    () => [...rules].sort((a, b) => (
      a.cheeseType.name.localeCompare(b.cheeseType.name, "ru")
      || a.actionName.localeCompare(b.actionName, "ru")
      || a.id - b.id
    )),
    [rules],
  );
  const totalRulesPages = Math.max(1, Math.ceil(sortedRules.length / pageSize));
  const paginatedRules = useMemo(
    () => sortedRules.slice((rulesPage - 1) * pageSize, rulesPage * pageSize),
    [sortedRules, rulesPage, pageSize],
  );
  const paginatedTasks = useMemo(
    () => filteredTasks.slice((page - 1) * pageSize, page * pageSize),
    [filteredTasks, page, pageSize],
  );

  const groupedTasks = useMemo(() => {
    const groups = new Map();
    paginatedTasks.forEach((task) => {
      const group = groups.get(task.plannedDate) ?? [];
      group.push(task);
      groups.set(task.plannedDate, group);
    });
    return [...groups.entries()];
  }, [paginatedTasks]);

  const tabCounts = useMemo(() => ({
    week: tasks.filter((task) => matchesTab(task, "week", today, weekEnd)).length,
    overdue: tasks.filter((task) => matchesTab(task, "overdue", today, weekEnd)).length,
    completed: tasks.filter((task) => matchesTab(task, "completed", today, weekEnd)).length,
    rules: rules.length,
  }), [tasks, rules, today, weekEnd]);

  function resetFilters() {
    setFilterCamera("");
    setFilterOperation("");
    setFilterExecutor("");
    setPage(1);
  }

  function changeTab(tab) {
    setActiveTab(tab);
    setPage(1);
    setRulesPage(1);
  }

  async function handleComplete(task) {
    setCompletingId(task.id);
    setActionError("");
    setNotice("");
    let completionConfirmed = false;
    try {
      await completeTask(task.id);
      completionConfirmed = true;

      const updatedTasks = await fetchTasks();
      setTasks(updatedTasks);
      const renewal = validateTaskRenewal({
        previousTasks: tasks,
        updatedTasks,
        originalTask: task,
        expectedDate: addDays(today, task.affinageRule.repeat),
      });

      if (!renewal.ok) {
        setActionError(renewal.message);
      } else {
        setNotice(`Задача №${task.id} выполнена. Следующая: ${formatDateHeading(renewal.nextTask.plannedDate, today)}.`);
      }
    } catch (error) {
      setActionError(completionConfirmed
        ? "Задача выполнена, но не удалось проверить создание следующей. Обновите список."
        : error instanceof Error ? error.message : "Не удалось выполнить задачу.");
    } finally {
      setCompletingId(null);
    }
  }

  async function handleCreateTask(event) {
    event.preventDefault();
    setCreating(true);
    setCreateError("");
    setCreateNotice("");
    try {
      await addTask({
        cheeseBatchId: Number(selectedBatchId),
        actionName: actionName.trim(),
        plannedDate,
        repeatDays: Number(repeatDays),
        executedById: selectedExecutorId ? Number(selectedExecutorId) : undefined,
      });
      setCreateNotice("Задача создана и добавлена в список.");
      setSelectedBatchId("");
      setActionName("");
      setRepeatDays("1");
      setSelectedExecutorId("");
      setPlannedDate(today);
      reloadTasks();
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : "Не удалось создать задачу.");
    } finally {
      setCreating(false);
    }
  }

  return {
    pageSize,
    today,
    weekEnd,
    tasks,
    rules,
    loading,
    loadError,
    rulesLoading,
    rulesLoadError,
    actionError,
    notice,
    completingId,
    cheeseBatches,
    optionsLoading,
    optionsError,
    selectedBatchId,
    actionName,
    repeatDays,
    selectedExecutorId,
    plannedDate,
    creating,
    createError,
    createNotice,
    activeTab,
    filterCamera,
    filterOperation,
    filterExecutor,
    sortDirection,
    page,
    rulesPage,
    cameras,
    operations,
    executors,
    executorOptions,
    batchOptions,
    selectedBatch,
    operationSuggestions,
    filteredTasks,
    totalPages,
    sortedRules,
    totalRulesPages,
    paginatedRules,
    paginatedTasks,
    groupedTasks,
    tabCounts,
    reloadTasks,
    reloadRules,
    reloadCreateOptions,
    resetFilters,
    changeTab,
    handleComplete,
    handleCreateTask,
    setFilterCamera,
    setFilterOperation,
    setFilterExecutor,
    setSortDirection,
    setPage,
    setRulesPage,
    setSelectedBatchId,
    setActionName,
    setRepeatDays,
    setSelectedExecutorId,
    setPlannedDate,
  };
}

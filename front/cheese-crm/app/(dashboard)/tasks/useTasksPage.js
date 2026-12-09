import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/app/auth";
import { completeTask, fetchTasks } from "@/util/requests/tasks";
import {
  addAffinageRule,
  deleteAffinageRule,
  fetchAffinageRules,
  updateAffinageRule,
} from "@/util/requests/affinageRules";
import { fetchCheeseTypes } from "@/util/requests/cheeseTypes";
import { validateTaskRenewal } from "@/util/task-renewal.mjs";
import { addDays, formatDateHeading, getCamera, localDate, matchesTab } from "./tasks-utils";

export function useTasksPage() {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [rulesLoading, setRulesLoading] = useState(true);
  const [rulesLoadError, setRulesLoadError] = useState("");
  const [rulesActionError, setRulesActionError] = useState("");
  const [rulesNotice, setRulesNotice] = useState("");
  const [deletingRuleId, setDeletingRuleId] = useState(null);
  const [editingRule, setEditingRule] = useState(null);
  const [rulesEditError, setRulesEditError] = useState("");
  const [savingRule, setSavingRule] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [completingId, setCompletingId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [rulesReloadKey, setRulesReloadKey] = useState(0);
  const [cheeseTypes, setCheeseTypes] = useState([]);
  const [cheeseTypesLoading, setCheeseTypesLoading] = useState(true);
  const [cheeseTypesError, setCheeseTypesError] = useState("");
  const [cheeseTypesReloadKey, setCheeseTypesReloadKey] = useState(0);
  const [selectedCheeseTypeId, setSelectedCheeseTypeId] = useState("");
  const [newRuleActionName, setNewRuleActionName] = useState("");
  const [newRuleRepeatDays, setNewRuleRepeatDays] = useState("1");
  const [creatingRule, setCreatingRule] = useState(false);
  const [createRuleError, setCreateRuleError] = useState("");
  const [createRuleNotice, setCreateRuleNotice] = useState("");
  const [activeTab, setActiveTab] = useState("week");
  const [filterCamera, setFilterCamera] = useState("");
  const [filterOperation, setFilterOperation] = useState("");
  const [filterExecutor, setFilterExecutor] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [page, setPage] = useState(1);
  const [rulesPage, setRulesPage] = useState(1);
  const pageSize = 10;

  const today = localDate(new Date());
  const weekStart = addDays(today, -7);
  const weekEnd = addDays(today, 7);
  const reloadTasks = useCallback(() => setReloadKey((key) => key + 1), []);
  const reloadRules = useCallback(() => setRulesReloadKey((key) => key + 1), []);
  const reloadCheeseTypes = useCallback(() => setCheeseTypesReloadKey((key) => key + 1), []);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setLoadError("");
      try {
        const result = await fetchTasks(token);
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
  }, [reloadKey, token]);

  useEffect(() => {
    let active = true;

    async function loadRules() {
      setRulesLoading(true);
      setRulesLoadError("");
      try {
        const result = await fetchAffinageRules(token);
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
  }, [rulesReloadKey, token]);

  useEffect(() => {
    let active = true;

    async function loadCheeseTypes() {
      setCheeseTypesLoading(true);
      setCheeseTypesError("");
      try {
        const result = await fetchCheeseTypes(token);
        if (active) setCheeseTypes(result);
      } catch (error) {
        if (active) {
          setCheeseTypesError(error instanceof Error ? error.message : "Не удалось загрузить виды сыра.");
        }
      } finally {
        if (active) setCheeseTypesLoading(false);
      }
    }

    loadCheeseTypes();
    return () => {
      active = false;
    };
  }, [cheeseTypesReloadKey, token]);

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
  const cheeseTypeOptions = useMemo(
    () => [...cheeseTypes]
      .sort((a, b) => b.id - a.id)
      .map((cheeseType) => ({ id: cheeseType.id, name: cheeseType.name })),
    [cheeseTypes],
  );

  const filteredTasks = useMemo(() => tasks
    .filter((task) => matchesTab(task, activeTab, today, weekStart, weekEnd))
    .filter((task) => !filterCamera || getCamera(task.cheeseBatch.location) === filterCamera)
    .filter((task) => !filterOperation || task.affinageRule.actionName === filterOperation)
    .filter((task) => !filterExecutor || task.executedBy?.login === filterExecutor)
    .sort((a, b) => {
      const dateOrder = a.plannedDate.localeCompare(b.plannedDate) * (sortDirection === "desc" ? 1 : -1);
      return dateOrder || a.id - b.id;
    }),
  [tasks, activeTab, today, weekStart, weekEnd, filterCamera, filterOperation, filterExecutor, sortDirection]);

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
    week: tasks.filter((task) => matchesTab(task, "week", today, weekStart, weekEnd)).length,
    overdue: tasks.filter((task) => matchesTab(task, "overdue", today, weekStart, weekEnd)).length,
    completed: tasks.filter((task) => matchesTab(task, "completed", today, weekStart, weekEnd)).length,
    rules: rules.length,
  }), [tasks, rules, today, weekStart, weekEnd]);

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

  async function handleDeleteRule(rule) {
    if (!window.confirm(`Удалить правило «${rule.actionName}»?`)) return;

    setDeletingRuleId(rule.id);
    setRulesActionError("");
    setRulesNotice("");
    try {
      await deleteAffinageRule(rule.id, token);
      setRules((currentRules) => currentRules.filter((item) => item.id !== rule.id));
      setRulesPage((currentPage) => Math.min(
        currentPage,
        Math.max(1, Math.ceil((rules.length - 1) / pageSize)),
      ));
      setRulesNotice(`Правило «${rule.actionName}» удалено.`);
    } catch (error) {
      setRulesActionError(error instanceof Error ? error.message : "Не удалось удалить правило аффинажа.");
    } finally {
      setDeletingRuleId(null);
    }
  }

  function startEditingRule(rule) {
    setRulesEditError("");
    setRulesActionError("");
    setRulesNotice("");
    setEditingRule(rule);
  }

  async function handleUpdateRule(values) {
    if (!editingRule) return;

    setSavingRule(true);
    setRulesEditError("");
    setRulesActionError("");
    setRulesNotice("");
    try {
      const updatedRule = await updateAffinageRule(editingRule.id, {
        cheeseTypeId: editingRule.cheeseType.id,
        actionName: values.actionName,
        repeat: values.repeat,
      }, token);
      setRules((currentRules) => currentRules.map((item) => (
        item.id === updatedRule.id ? updatedRule : item
      )));
      setEditingRule(null);
      setRulesNotice(`Правило «${updatedRule.actionName}» изменено.`);
    } catch (error) {
      setRulesEditError(error instanceof Error ? error.message : "Не удалось изменить правило аффинажа.");
    } finally {
      setSavingRule(false);
    }
  }

  async function handleComplete(task) {
    setCompletingId(task.id);
    setActionError("");
    setNotice("");
    let completionConfirmed = false;
    try {
      await completeTask(task.id, token);
      completionConfirmed = true;

      const updatedTasks = await fetchTasks(token);
      setTasks(updatedTasks);
      const recurrenceStartDate = task.plannedDate > today ? task.plannedDate : today;
      const renewal = validateTaskRenewal({
        previousTasks: tasks,
        updatedTasks,
        originalTask: task,
        expectedDate: addDays(recurrenceStartDate, task.affinageRule.repeat),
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

  async function handleCreateRule(event) {
    event.preventDefault();
    setCreatingRule(true);
    setCreateRuleError("");
    setCreateRuleNotice("");
    try {
      await addAffinageRule({
        cheeseTypeId: Number(selectedCheeseTypeId),
        actionName: newRuleActionName.trim(),
        repeat: Number(newRuleRepeatDays),
      }, token);
      setCreateRuleNotice(
        "Правило создано. Для новых партий задачи будут формироваться отдельно; существующим партиям backend автоматически задачу не добавляет.",
      );
      setSelectedCheeseTypeId("");
      setNewRuleActionName("");
      setNewRuleRepeatDays("1");
      reloadRules();
    } catch (error) {
      setCreateRuleError(error instanceof Error ? error.message : "Не удалось создать правило аффинажа.");
    } finally {
      setCreatingRule(false);
    }
  }

  return {
    pageSize,
    today,
    tasks,
    rules,
    loading,
    loadError,
    rulesLoading,
    rulesLoadError,
    rulesActionError,
    rulesNotice,
    deletingRuleId,
    editingRule,
    rulesEditError,
    savingRule,
    actionError,
    notice,
    completingId,
    cheeseTypesLoading,
    cheeseTypesError,
    selectedCheeseTypeId,
    newRuleActionName,
    newRuleRepeatDays,
    creatingRule,
    createRuleError,
    createRuleNotice,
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
    cheeseTypeOptions,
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
    reloadCheeseTypes,
    resetFilters,
    changeTab,
    handleDeleteRule,
    startEditingRule,
    closeEditingRule: () => setEditingRule(null),
    handleUpdateRule,
    handleComplete,
    handleCreateRule,
    setFilterCamera,
    setFilterOperation,
    setFilterExecutor,
    setSortDirection,
    setPage,
    setRulesPage,
    setSelectedCheeseTypeId,
    setNewRuleActionName,
    setNewRuleRepeatDays,
  };
}

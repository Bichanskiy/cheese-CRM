'use client';

import { useCallback, useEffect, useMemo, useState } from "react";
import { completeTask, fetchTasks } from "@/util/requests/tasks";
import { fetchAffinageRules } from "@/util/requests/affinageRules";
import { taskStatusLabels } from "@/util/z-utils";
import "@/app/styles/dashboard-common.css";
import "@/app/styles/dashboard-tasks.css";

const weekDays = 7;

function localDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return localDate(date);
}

function formatDateHeading(value, today) {
  const date = new Date(`${value}T00:00:00`);
  const formatted = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  }).format(date);
  if (value === today) return `Сегодня, ${formatted}`;
  if (value === addDays(today, 1)) return `Завтра, ${formatted}`;
  return formatted;
}

function formatDateTime(value) {
  if (!value) return "—";
  return new Date(value).toLocaleString("ru-RU", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function getCamera(location) {
  return location?.match(/камера\s*\d+/i)?.[0] ?? "Камера не указана";
}

function getStatus(task, today) {
  if (task.status === "PENDING" && task.plannedDate < today) {
    return { label: "Просрочено", className: "overdue" };
  }
  if (task.status === "PENDING") return { label: "Ожидает", className: "pending" };
  return {
    label: taskStatusLabels[task.status] ?? task.status,
    className: task.status.toLowerCase(),
  };
}

function matchesTab(task, tab, today, weekEnd) {
  if (tab === "all") return true;
  if (tab === "overdue") return task.status === "PENDING" && task.plannedDate < today;
  if (tab === "completed") return task.status === "COMPLETED";
  return task.plannedDate <= weekEnd;
}

export default function Tasks() {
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

  const filteredTasks = useMemo(() => tasks
    .filter((task) => matchesTab(task, activeTab, today, weekEnd))
    .filter((task) => !filterCamera || getCamera(task.cheeseBatch.location) === filterCamera)
    .filter((task) => !filterOperation || task.affinageRule.actionName === filterOperation)
    .filter((task) => !filterExecutor || task.executedBy?.login === filterExecutor)
    .sort((a, b) => {
      const dateOrder = a.plannedDate.localeCompare(b.plannedDate) * (sortDirection === "asc" ? 1 : -1);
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
    [sortedRules, rulesPage],
  );
  const paginatedTasks = useMemo(
    () => filteredTasks.slice((page - 1) * pageSize, page * pageSize),
    [filteredTasks, page],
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
    try {
      await completeTask(task.id);
      setNotice(`Задача №${task.id} выполнена. Следующая задача по правилу создана.`);
      reloadTasks();
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Не удалось выполнить задачу.");
    } finally {
      setCompletingId(null);
    }
  }

  return (
    <>
      <main className="dashboard-page dashboard-tasks__wrapper">
        <header className="dashboard-page__header dashboard-tasks__header">
          <div>
            <p className="dashboard-page__eyebrow dashboard-tasks__header-hint">Планирование и выполнение</p>
            <h1 className="dashboard-page__title dashboard-tasks__title">Задачи аффинажа</h1>
          </div>
          <div className="dashboard-tasks__tabs" role="tablist" aria-label="Период и статус задач">
            {[
              ["week", "Неделя"],
              ["overdue", "Просрочено"],
              ["completed", "Выполнено"],
              ["rules", "Правила аффинажа"],
            ].map(([tab, label]) => (
              <button
                aria-selected={activeTab === tab}
                className={`dashboard-tasks__tab${activeTab === tab ? " dashboard-tasks__tab_active" : ""}`}
                key={tab}
                onClick={() => changeTab(tab)}
                role="tab"
                type="button"
              >
                {label}
                <span>{tabCounts[tab]}</span>
              </button>
            ))}
          </div>
        </header>

        <div className="dashboard-tasks__columns">
          <section className="dashboard-tasks__main-column" aria-label="Список задач">
            {activeTab !== "rules" && <div className="dashboard-page__card dashboard-tasks__filters-card">
              <label className="dashboard-page__filter dashboard-tasks__filter">
                <span>Камера</span>
                <select
                  className="dashboard-page__control"
                  value={filterCamera}
                  onChange={(event) => {
                    setFilterCamera(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">Все камеры</option>
                  {cameras.map((camera) => <option key={camera} value={camera}>{camera}</option>)}
                </select>
              </label>
              <label className="dashboard-page__filter dashboard-tasks__filter">
                <span>Операция</span>
                <select
                  className="dashboard-page__control"
                  value={filterOperation}
                  onChange={(event) => {
                    setFilterOperation(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">Все операции</option>
                  {operations.map((operation) => <option key={operation} value={operation}>{operation}</option>)}
                </select>
              </label>
              <label className="dashboard-page__filter dashboard-tasks__filter">
                <span>Исполнитель</span>
                <select
                  className="dashboard-page__control"
                  value={filterExecutor}
                  onChange={(event) => {
                    setFilterExecutor(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">Все</option>
                  {executors.map((executor) => <option key={executor} value={executor}>{executor}</option>)}
                </select>
              </label>
              <label className="dashboard-page__filter dashboard-tasks__filter dashboard-tasks__sort">
                <span>Сортировка по дате</span>
                <select
                  className="dashboard-page__control"
                  value={sortDirection}
                  onChange={(event) => {
                    setSortDirection(event.target.value);
                    setPage(1);
                  }}
                >
                  <option value="asc">Сначала ранние</option>
                  <option value="desc">Сначала поздние</option>
                </select>
              </label>
              {(filterCamera || filterOperation || filterExecutor) && (
                <button
                  className="dashboard-tasks__reset"
                  onClick={resetFilters}
                  type="button"
                >
                  Сбросить
                </button>
              )}
            </div>}

            {activeTab === "rules" ? (
              <section className="dashboard-page__card dashboard-tasks__list-card" aria-label="Правила аффинажа">
                {rulesLoading && <p className="dashboard-tasks__state">Загружаем правила аффинажа…</p>}
                {!rulesLoading && rulesLoadError && (
                  <div className="dashboard-tasks__state dashboard-tasks__state-error" role="alert">
                    <p>Не удалось загрузить правила аффинажа: {rulesLoadError}</p>
                    <button onClick={() => setRulesReloadKey((key) => key + 1)} type="button">Повторить</button>
                  </div>
                )}
                {!rulesLoading && !rulesLoadError && !sortedRules.length && (
                  <p className="dashboard-tasks__state">Правил аффинажа пока нет.</p>
                )}
                {!rulesLoading && !rulesLoadError && paginatedRules.length > 0 && (
                  <>
                    <div className="dashboard-tasks__table-scroll">
                      <table className="dashboard-tasks__table dashboard-tasks__rules-table">
                        <thead>
                          <tr>
                            <th scope="col">ID правила</th>
                            <th scope="col">Тип сыра</th>
                            <th scope="col">Операция</th>
                            <th scope="col">Повторять каждые</th>
                          </tr>
                        </thead>
                        <tbody>
                          {paginatedRules.map((rule) => (
                            <tr className="dashboard-tasks__row" key={rule.id}>
                              <td>
                                <span className="dashboard-tasks__mobile-label">ID правила</span>
                                {rule.id}
                              </td>
                              <td>
                                <span className="dashboard-tasks__mobile-label">Тип сыра</span>
                                {rule.cheeseType.name}
                              </td>
                              <td>
                                <span className="dashboard-tasks__mobile-label">Операция</span>
                                {rule.actionName}
                              </td>
                              <td>
                                <span className="dashboard-tasks__mobile-label">Повторять каждые</span>
                                {rule.repeat} {rule.repeat === 1 ? "день" : "дней"}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <nav className="dashboard-page__pagination dashboard-tasks__pagination" aria-label="Страницы правил аффинажа">
                      <span className="dashboard-tasks__pagination-summary">
                        Показано {(rulesPage - 1) * pageSize + 1}–{Math.min(rulesPage * pageSize, sortedRules.length)} из {sortedRules.length}
                      </span>
                      <button
                        className="dashboard-page__button dashboard-page__button--secondary"
                        disabled={rulesPage === 1}
                        onClick={() => setRulesPage((currentPage) => Math.max(1, currentPage - 1))}
                        type="button"
                      >
                        Назад
                      </button>
                      <span>Страница {rulesPage} из {totalRulesPages}</span>
                      <button
                        className="dashboard-page__button dashboard-page__button--primary"
                        disabled={rulesPage === totalRulesPages}
                        onClick={() => setRulesPage((currentPage) => Math.min(totalRulesPages, currentPage + 1))}
                        type="button"
                      >
                        Вперёд
                      </button>
                    </nav>
                  </>
                )}
              </section>
            ) : (
            <section className="dashboard-page__card dashboard-tasks__list-card" aria-label="Задачи по дням">
              {actionError && (
                <p className="dashboard-tasks__message dashboard-tasks__message-error" role="alert">
                  {actionError}
                </p>
              )}
              {notice && (
                <p className="dashboard-tasks__message dashboard-tasks__message-success" role="status">
                  {notice}
                </p>
              )}
              {loading && <p className="dashboard-tasks__state">Загружаем задачи…</p>}
              {!loading && loadError && (
                <div className="dashboard-tasks__state dashboard-tasks__state-error" role="alert">
                  <p>Не удалось загрузить задачи: {loadError}</p>
                  <button onClick={reloadTasks} type="button">Повторить</button>
                </div>
              )}
              {!loading && !loadError && !filteredTasks.length && (
                <p className="dashboard-tasks__state">
                  {tasks.length ? "По выбранным условиям задачи не найдены." : "Задач пока нет."}
                </p>
              )}

              {!loading && !loadError && groupedTasks.length > 0 && (
                <div className="dashboard-tasks__table-scroll">
                  <table className="dashboard-tasks__table">
                    <thead>
                      <tr>
                        <th scope="col">Сыр</th>
                        <th scope="col">Место</th>
                        <th scope="col">Операция</th>
                        <th scope="col">Исполнитель</th>
                        <th scope="col">Статус</th>
                        <th scope="col">Действия</th>
                      </tr>
                    </thead>
                    {groupedTasks.map(([date, dayTasks]) => (
                      <tbody key={date}>
                        <tr className="dashboard-tasks__day-row">
                          <th className="dashboard-tasks__day-heading" colSpan={6} scope="rowgroup">
                            {formatDateHeading(date, today)}
                          </th>
                        </tr>
                        {dayTasks.map((task) => {
                          const status = getStatus(task, today);
                          const canComplete = task.status === "PENDING";
                          const cheeseBatch = task.cheeseBatch;
                          const cheeseType = cheeseBatch.cheeseType;
                          const rule = task.affinageRule;
                          const executor = task.executedBy;
                          return (
                            <tr className="dashboard-tasks__row" key={task.id}>
                              <td className="dashboard-tasks__batch">
                                <span className="dashboard-tasks__mobile-label">Сыр / партия</span>
                                <strong>{cheeseType.name}</strong>
                                <span>Партия {String(cheeseBatch.id).padStart(4, "0")}</span>
                              </td>
                              <td className="dashboard-tasks__location">
                                <span className="dashboard-tasks__mobile-label">Место</span>
                                {cheeseBatch.location || "Не указано"}
                              </td>
                              <td className="dashboard-tasks__operation">
                                <span className="dashboard-tasks__mobile-label">Операция</span>
                                {rule.actionName}
                              </td>
                              <td className="dashboard-tasks__executor">
                                <span className="dashboard-tasks__mobile-label">Исполнитель</span>
                                {executor?.login ?? "—"}
                                {task.status === "COMPLETED" && task.executionTime && (
                                  <small>{formatDateTime(task.executionTime)}</small>
                                )}
                              </td>
                              <td className="dashboard-tasks__status-cell">
                                <span className="dashboard-tasks__mobile-label">Статус</span>
                                <span className={`dashboard-tasks__status dashboard-tasks__status-${status.className}`}>
                                  {status.label}
                                </span>
                              </td>
                              <td className="dashboard-tasks__action">
                                {canComplete ? (
                                  <button
                                    className="dashboard-tasks__complete"
                                    disabled={completingId !== null}
                                    onClick={() => handleComplete(task)}
                                    type="button"
                                  >
                                    {completingId === task.id ? "Сохраняем…" : "Выполнить"}
                                  </button>
                                ) : (
                                  <span className="dashboard-tasks__completed-label">
                                    {task.status === "COMPLETED" ? "Выполнено" : "—"}
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    ))}
                  </table>
                </div>
              )}
              {!loading && !loadError && filteredTasks.length > 0 && (
                <nav className="dashboard-page__pagination dashboard-tasks__pagination" aria-label="Страницы задач">
                  <button
                    className="dashboard-page__button dashboard-page__button--secondary"
                    disabled={page === 1}
                    onClick={() => setPage((currentPage) => Math.max(1, currentPage - 1))}
                    type="button"
                  >
                    Назад
                  </button>
                  <span>Страница {page} из {totalPages}</span>
                  <button
                    className="dashboard-page__button dashboard-page__button--primary"
                    disabled={page === totalPages}
                    onClick={() => setPage((currentPage) => Math.min(totalPages, currentPage + 1))}
                    type="button"
                  >
                    Вперёд
                  </button>
                </nav>
              )}
            </section>
            )}
          </section>

          <aside className="dashboard-page__card dashboard-tasks__create-card" aria-labelledby="create-task-title">
            <h2 id="create-task-title">Новая задача</h2>
            <p className="dashboard-tasks__form-notice">
              Макет формы. Создание отдельной задачи пока не подключено к API.
            </p>
            <fieldset className="dashboard-tasks__form-fields" disabled>
              <label>
                <span>Партия сыра</span>
                <select defaultValue="">
                  <option value="">Выберите партию</option>
                </select>
              </label>
              <label>
                <span>Операция</span>
                <select defaultValue="">
                  <option value="">Выберите операцию</option>
                </select>
              </label>
              <label>
                <span>Плановая дата</span>
                <input type="date" />
              </label>
              <label>
                <span>Повторять через (дней)</span>
                <input inputMode="numeric" placeholder="Например, 2" />
              </label>
              <p className="dashboard-tasks__form-hint">
                Задачи создаются автоматически при создании партии по правилам ухода.
              </p>
              <label>
                <span>Исполнитель</span>
                <select defaultValue="">
                  <option value="">Выберите исполнителя</option>
                </select>
              </label>
              <button className="dashboard-tasks__create-button" type="button">
                Создать задачу
              </button>
            </fieldset>
          </aside>
        </div>
      </main>
    </>
  );
}

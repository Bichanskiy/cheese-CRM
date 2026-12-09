import { taskLogsResponseSchema } from "@/util/schemas/response-schemas";
import { taskRequestSchema } from "@/util/schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchTasks(token) {
    const res = await apiFetch("tasks", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, taskLogsResponseSchema);
}

export async function fetchTodayTasks(token) {
    const res = await apiFetch("tasks/today", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, taskLogsResponseSchema);
}

export async function completeTask(id, token) {
    const taskId = idSchema.parse(id)

    const res = await apiFetch(`tasks/${taskId}/complete`, {
        method: "POST",
        headers: apiAuthHeaders(token)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function addTask(input, token) {
    let body;
    try {
        body = taskRequestSchema.parse(input);
    } catch (error) {
        if (error && error.name === "ZodError") {
            throw new Error("Проверьте правильность заполнения полей формы.");
        }
        throw error;
    }

    const res = await apiFetch("tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (res.status === 404 || res.status === 405) {
        throw new Error("Создание отдельных задач пока не поддерживается текущим сервером.");
    }
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
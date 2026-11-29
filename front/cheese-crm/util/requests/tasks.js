import { taskLogsResponseSchema } from "@/util/schemas/response-schemas";
import { taskRequestSchema } from "@/util/schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchTasks() {
    const res = await apiFetch("tasks");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, taskLogsResponseSchema);
}

export async function completeTask(id) {
    const taskId = idSchema.parse(id)

    const res = await apiFetch(`tasks/${taskId}/complete`, {
        method: "POST"
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function addTask(input) {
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
    })

    if (res.status === 404 || res.status === 405) {
        throw new Error("Создание отдельных задач пока не поддерживается сервером.");
    }
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
import { taskLogsResponseSchema } from "@/util/schemas/response-schemas";
import { idSchema } from "@/util/z-utils";
import { apiUrl } from "@/util/requests/api";

export async function fetchTasks() {
    const res = await fetch(apiUrl("tasks"));
    if (!res.ok) throw new Error("Error occured during tasks fetching");
    return taskLogsResponseSchema.parse(await res.json());
}

export async function completeTask(id) {
    const taskId = idSchema.parse(id)
    
    const res = await fetch(apiUrl(`tasks/${taskId}/complete`), {
        method: "POST"
    })

    if (!res.ok) throw new Error("Cannot complete the task")
}
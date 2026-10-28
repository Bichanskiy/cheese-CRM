import { taskLogsResponseSchema } from "@/util/schemas/response-schemas";
import { idSchema } from "@/util/z-utils";

const serverIP = process.env.SERVER_IP

export async function fetchTasks() {
    const res = await fetch(`${serverIP}/api/tasks`);
    if (!res.ok) throw new Error("Error occured during tasks fetching");
    return taskLogsResponseSchema.parse(await res.json());
}

export async function completeTask(id) {
    const taskId = idSchema.parse(id)
    
    const res = await fetch(`${serverIP}/api/tasks/${taskId}/complete`, {
        method: "POST"
    })

    if (!res.ok) throw new Error("Cannot complete the task")
}
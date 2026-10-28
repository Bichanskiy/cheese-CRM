import { taskLogsResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchTasks() {
    const res = await fetch(`${serverIP}/api/tasks`);
    if (!res.ok) throw new Error("Error occured during tasks fetching");
    return taskLogsResponseSchema.parse(await res.json());
}
import { cheeseBatchesResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchCheeseBatches() {
    const res = await fetch(`${serverIP}/api/cheese`)
    if (!res.ok) throw new Error("Error occured during cheese batches fetching");
    return cheeseBatchesResponseSchema.parse(await res.json())
}
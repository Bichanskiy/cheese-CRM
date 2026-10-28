import { milkBatchResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchMilkBatches() {
    const res = await fetch(`${serverIP}/api/milk`)
    if (!res.ok) throw new Error("Error occured during milk batches fetching");
    return milkBatchResponseSchema.parse(await res.json())
}
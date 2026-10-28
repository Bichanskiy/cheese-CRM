import { milkBatchResponseSchema } from "@/util/schemas/response-schemas";
import { milkBatchRequestSchema } from "@/util/schemas/request-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchMilkBatches() {
    const res = await fetch(`${serverIP}/api/milk`)
    if (!res.ok) throw new Error("Error occured during milk batches fetching");
    return milkBatchResponseSchema.parse(await res.json())
}

export async function addMilkBatch(input) {
    const body = milkBatchRequestSchema.parse(input)

    const res = await fetch(`${serverIP}/api/milk`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
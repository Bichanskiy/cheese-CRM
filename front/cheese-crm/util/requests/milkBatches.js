import { milkBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { milkBatchRequestSchema } from "@/util/schemas/request-schemas";
import { apiUrl } from "@/util/requests/api";

export async function fetchMilkBatches() {
    const res = await fetch(apiUrl("milk"))
    if (!res.ok) throw new Error("Error occured during milk batches fetching");
    return milkBatchesResponseSchema.parse(await res.json())
}

export async function addMilkBatch(input) {
    const body = milkBatchRequestSchema.parse(input)

    const res = await fetch(apiUrl("milk"),{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
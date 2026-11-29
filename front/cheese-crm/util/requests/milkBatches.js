import { milkBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { milkBatchRequestSchema } from "@/util/schemas/request-schemas";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchMilkBatches() {
    const res = await apiFetch("milk");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, milkBatchesResponseSchema);
}

export async function addMilkBatch(input) {
    const body = milkBatchRequestSchema.parse(input)

    const res = await apiFetch("milk",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
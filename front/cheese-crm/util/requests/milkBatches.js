import { milkBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { milkBatchRequestSchema, milkBatchUpdateRequestSchema } from "@/util/schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchMilkBatches(token) {
    const res = await apiFetch("milk", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, milkBatchesResponseSchema);
}

export async function addMilkBatch(input, token) {
    const body = milkBatchRequestSchema.parse(input)

    const res = await apiFetch("milk",{
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function updateMilkBatch(id, input, token) {
    const batchId = idSchema.parse(id);
    const body = milkBatchUpdateRequestSchema.parse(input);
    const res = await apiFetch(`milk/${batchId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function deleteMilkBatch(id, token) {
    const batchId = idSchema.parse(id);
    const res = await apiFetch(`milk/${batchId}`, {
        method: "DELETE",
        headers: apiAuthHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
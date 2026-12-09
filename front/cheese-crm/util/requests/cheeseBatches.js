import { cheeseBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseBatchRequestSchema, cheeseBatchUpdateRequestSchema } from "@/util/schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchCheeseBatches(token) {
    const res = await apiFetch("cheese", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, cheeseBatchesResponseSchema);
}

export async function addCheeseBatch(input, token) {
    const body = cheeseBatchRequestSchema.parse(input)

    const res = await apiFetch("cheese",{
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function updateCheeseBatch(id, input, token) {
    const batchId = idSchema.parse(id);
    const body = cheeseBatchUpdateRequestSchema.parse(input);
    const res = await apiFetch(`cheese/${batchId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function deleteCheeseBatch(id, token) {
    const batchId = idSchema.parse(id);
    const res = await apiFetch(`cheese/${batchId}`, {
        method: "DELETE",
        headers: apiAuthHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
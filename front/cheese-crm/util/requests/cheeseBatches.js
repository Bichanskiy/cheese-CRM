import { cheeseBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseBatchRequestSchema } from "@/util/schemas/request-schemas";
import { cheeseBatchResponseSchema } from "@/util/schemas/response-schemas";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchCheeseBatches() {
    const res = await apiFetch("cheese");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, cheeseBatchesResponseSchema);
}

export async function addCheeseBatch(input) {
    const body = cheeseBatchRequestSchema.parse(input)

    const res = await apiFetch("cheese",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
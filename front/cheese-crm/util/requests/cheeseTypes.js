import {
    cheeseTypeResponseSchema,
    cheeseTypesResponseSchema
} from "@/util/schemas/response-schemas";
import { cheeseTypeRequestSchema, cheeseTypeUpdateRequestSchema } from "@/util/schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchCheeseTypes(token) {
    const res = await apiFetch("cheese_types", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, cheeseTypesResponseSchema);
}

export async function addCheeseType(input, token) {
    const body = cheeseTypeRequestSchema.parse(input)

    const res = await apiFetch("cheese_types",{
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function updateCheeseType(id, input, token) {
    const typeId = idSchema.parse(id);
    const body = cheeseTypeUpdateRequestSchema.parse(input);
    const res = await apiFetch(`cheese_types/${typeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, cheeseTypeResponseSchema);
}

export async function deleteCheeseType(id, token) {
    const typeId = idSchema.parse(id);
    const res = await apiFetch(`cheese_types/${typeId}`, {
        method: "DELETE",
        headers: apiAuthHeaders(token)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
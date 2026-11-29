import { cheeseTypesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseTypeRequestSchema } from "@/util/schemas/request-schemas";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchCheeseTypes() {
    const res = await apiFetch("cheese_types");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, cheeseTypesResponseSchema);
}

export async function addCheeseType(input) {
    const body = cheeseTypeRequestSchema.parse(input)

    const res = await apiFetch("cheese_types",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
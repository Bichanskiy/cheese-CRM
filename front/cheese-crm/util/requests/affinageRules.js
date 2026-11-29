import { affinageRulesResponseSchema } from "@/util/schemas/response-schemas";
import { affinageRuleRequestSchema } from "../schemas/request-schemas";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchAffinageRules() {
    const res = await apiFetch("affinage");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, affinageRulesResponseSchema);
}

export async function addAffinageRule(input) {
    const body = affinageRuleRequestSchema.parse(input)

    const res = await apiFetch("affinage",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
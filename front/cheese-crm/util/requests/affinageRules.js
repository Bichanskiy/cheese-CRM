import {
    affinageRuleResponseSchema,
    affinageRulesResponseSchema
} from "@/util/schemas/response-schemas";
import { affinageRuleRequestSchema, affinageRuleUpdateRequestSchema } from "../schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchAffinageRules(token) {
    const res = await apiFetch("affinage", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, affinageRulesResponseSchema);
}

export async function addAffinageRule(input, token) {
    const body = affinageRuleRequestSchema.parse(input)

    const res = await apiFetch("affinage",{
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function updateAffinageRule(id, input, token) {
    const ruleId = idSchema.parse(id);
    const body = affinageRuleUpdateRequestSchema.parse(input);
    const res = await apiFetch(`affinage/${ruleId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, affinageRuleResponseSchema);
}

export async function deleteAffinageRule(id, token) {
    const ruleId = idSchema.parse(id);
    const res = await apiFetch(`affinage/${ruleId}`, {
        method: "DELETE",
        headers: apiAuthHeaders(token)
    });

    if (res.status === 409) {
        throw new Error("Правило используется в задачах и не может быть удалено.");
    }
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
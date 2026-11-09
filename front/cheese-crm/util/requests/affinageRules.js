import { affinageRulesResponseSchema } from "@/util/schemas/response-schemas";
import { affinageRuleRequestSchema } from "../schemas/request-schemas";
import { apiUrl } from "@/util/requests/api";

export async function fetchAffinageRules() {
    const res = await fetch(apiUrl("affinage"))
    if (!res.ok) throw new Error("Error occured during affinage rules fetching");
    return affinageRulesResponseSchema.parse(await res.json())
}

export async function addAffinageRule(input) {
    const body = affinageRuleRequestSchema.parse(input)

    const res = await fetch(apiUrl("affinage"),{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
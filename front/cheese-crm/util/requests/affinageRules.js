import { affinageRuleResponseSchema } from "@/util/schemas/response-schemas";
import { affinageRuleRequestSchema } from "../schemas/request-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchAffinageRules() {
    const res = await fetch(`${serverIP}/api/affinage`)
    if (!res.ok) throw new Error("Error occured during affinage rules fetching");
    return affinageRuleResponseSchema.parse(await res.json())
}

export async function addAffinageRule(input) {
    const body = affinageRuleRequestSchema.parse(input)

    const res = await fetch(`${serverIP}/api/affinage`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
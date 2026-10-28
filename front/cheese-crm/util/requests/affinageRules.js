import { affinageRuleResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchAffinageRules() {
    const res = await fetch(`${serverIP}/api/affinage`)
    if (!res.ok) throw new Error("Error occured during affinage rules fetching");
    return affinageRuleResponseSchema.parse(await res.json())
}
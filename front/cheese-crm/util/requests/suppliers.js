import { supplierResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchMilkBatches() {
    const res = await fetch(`${serverIP}/api/suppliers`)
    if (!res.ok) throw new Error("Error occured during suppliers fetching");
    return supplierResponseSchema.parse(await res.json())
}
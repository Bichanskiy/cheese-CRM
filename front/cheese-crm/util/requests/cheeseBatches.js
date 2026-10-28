import { cheeseBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseBatchResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchCheeseBatches() {
    const res = await fetch(`${serverIP}/api/cheese`)
    if (!res.ok) throw new Error("Error occured during cheese batches fetching");
    return cheeseBatchesResponseSchema.parse(await res.json())
}

export async function addCheeseBatch(input) {
    const body = cheeseBatchResponseSchema.parse(input)

    const res = await fetch(`${serverIP}/api/cheese`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
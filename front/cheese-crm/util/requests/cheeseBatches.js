import { cheeseBatchesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseBatchRequestSchema } from "@/util/schemas/request-schemas";
import { cheeseBatchResponseSchema } from "@/util/schemas/response-schemas";
import { apiUrl } from "@/util/requests/api";

export async function fetchCheeseBatches() {
    const res = await fetch(apiUrl("cheese"))
    if (!res.ok) throw new Error("Error occured during cheese batches fetching");
    return cheeseBatchesResponseSchema.parse(await res.json())
}

export async function addCheeseBatch(input) {
    const body = cheeseBatchRequestSchema.parse(input)

    const res = await fetch(apiUrl("cheese"),{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
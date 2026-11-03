import { cheeseTypesResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseTypeRequestSchema } from "@/util/schemas/request-schemas";
import { apiUrl } from "@/util/requests/api";

export async function fetchCheeseTypes() {
    const res = await fetch(apiUrl("cheese_types"))
    if (!res.ok) throw new Error("Error occured during cheese types fetching");
    return cheeseTypesResponseSchema.parse(await res.json())
}

export async function addCheeseType(input) {
    const body = cheeseTypeRequestSchema.parse(input)

    const res = await fetch(apiUrl("cheese_types"),{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
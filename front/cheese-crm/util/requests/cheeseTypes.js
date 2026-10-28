import { cheeseTypeResponseSchema } from "@/util/schemas/response-schemas";
import { cheeseTypeRequestSchema } from "@/util/schemas/request-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchCheeseTypes() {
    const res = await fetch(`${serverIP}/api/cheese_types`)
    if (!res.ok) throw new Error("Error occured during cheese types fetching");
    return cheeseTypeResponseSchema.parse(await res.json())
}

export async function addCheeseType(input) {
    const body = cheeseTypeRequestSchema.parse(input)

    const res = await fetch(`${serverIP}/api/cheese_types`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
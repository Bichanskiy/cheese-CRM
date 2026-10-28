import { cheeseTypeResponseSchema } from "@/util/schemas/response-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchCheeseTypes() {
    const res = await fetch(`${serverIP}/api/cheese_types`)
    if (!res.ok) throw new Error("Error occured during cheese types fetching");
    return cheeseTypeResponseSchema.parse(await res.json())
}
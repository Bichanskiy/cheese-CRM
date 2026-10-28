import { supplierResponseSchema } from "@/util/schemas/response-schemas";
import { supplierRequestSchema } from "../schemas/request-schemas";

const serverIP = process.env.SERVER_IP

export async function fetchSuppliers() {
    const res = await fetch(`${serverIP}/api/suppliers`)
    if (!res.ok) throw new Error("Error occured during suppliers fetching");
    return supplierResponseSchema.parse(await res.json())
}

export async function addSupplier(input) {
    const body = supplierRequestSchema.parse(input)

    const res = await fetch(`${serverIP}/api/suppliers`,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}
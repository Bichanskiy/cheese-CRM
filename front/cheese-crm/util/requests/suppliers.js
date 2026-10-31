import { suppliersResponseSchema } from "@/util/schemas/response-schemas";
import { supplierRequestSchema } from "../schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiUrl } from "@/util/requests/api";

export async function fetchSuppliers() {
    const res = await fetch(apiUrl("suppliers"))
    if (!res.ok) throw new Error("Error occured during suppliers fetching");
    return suppliersResponseSchema.parse(await res.json())
}

export async function addSupplier(input) {
    const body = supplierRequestSchema.parse(input)

    const res = await fetch(apiUrl("suppliers"),{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(`Server error (${res.status})`);
}

export async function deleteSupplier(id) {
    const supplierId = idSchema.parse(id)
    
    const res = await fetch(apiUrl(`suppliers/${supplierId}`), {
        method: "DELETE"
    })

    if (!res.ok) throw new Error("Cannot delete the supplier")
}
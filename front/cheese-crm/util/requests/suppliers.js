import { suppliersResponseSchema } from "@/util/schemas/response-schemas";
import { supplierRequestSchema } from "../schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchSuppliers() {
    const res = await apiFetch("suppliers");
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, suppliersResponseSchema);
}

export async function addSupplier(input) {
    const body = supplierRequestSchema.parse(input)

    const res = await apiFetch("suppliers",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function deleteSupplier(id) {
    const supplierId = idSchema.parse(id)
    
    const res = await apiFetch(`suppliers/${supplierId}`, {
        method: "DELETE"
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}
import {
    supplierResponseSchema,
    suppliersResponseSchema
} from "@/util/schemas/response-schemas";
import { supplierRequestSchema, supplierUpdateRequestSchema } from "../schemas/request-schemas";
import { idSchema } from "@/util/z-utils";
import { apiAuthHeaders, apiErrorMessage, apiFetch, readApiJson } from "@/util/requests/api";

export async function fetchSuppliers(token) {
    const res = await apiFetch("suppliers", { headers: apiAuthHeaders(token) });
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, suppliersResponseSchema);
}

export async function addSupplier(input, token) {
    const body = supplierRequestSchema.parse(input)

    const res = await apiFetch("suppliers",{
        method: "POST",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    })

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function deleteSupplier(id, token) {
    const supplierId = idSchema.parse(id)
    
    const res = await apiFetch(`suppliers/${supplierId}`, {
        method: "DELETE",
        headers: apiAuthHeaders(token)
    })

    if (res.status === 409) {
        throw new Error("Нельзя удалить поставщика, к которому привязаны партии молока.");
    }
    if (!res.ok) throw new Error(apiErrorMessage(res.status));
}

export async function updateSupplier(id, input, token) {
    const supplierId = idSchema.parse(id);
    const body = supplierUpdateRequestSchema.parse(input);
    const res = await apiFetch(`suppliers/${supplierId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", ...apiAuthHeaders(token) },
        body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error(apiErrorMessage(res.status));
    return readApiJson(res, supplierResponseSchema);
}
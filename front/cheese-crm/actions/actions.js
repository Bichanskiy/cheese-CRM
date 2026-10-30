"use server";

import { addMilkBatch } from "@/util/requests/milkBatches";

export async function getSuppliersAction() {
    return [{ id: 1, name: "1" }, {id:2, name:"2"}];
}

export async function addMilkBatchAction(_previousState, formData) {
    const numberOrUndefined = (name) => {
        const value = formData.get(name);
        return value ? Number(value) : undefined;
    };

    try {
        await addMilkBatch({
            supplierId: Number(formData.get("supplierId")),
            volume: numberOrUndefined("volume"),
            temperature: numberOrUndefined("temperature"),
            fatPercentage: numberOrUndefined("fatPercentage"),
            proteinPercentage: numberOrUndefined("proteinPercentage"),
            acidity: numberOrUndefined("acidity")
        });
        return { message: "Приёмка сохранена.", success: true };
    } catch (error) {
        return {
            message: error instanceof Error ? error.message : "Не удалось сохранить приёмку.",
            success: false
        };
    }
}

"use server";

import { addMilkBatch } from "@/util/requests/milkBatches";
import { addCheeseBatch } from "@/util/requests/cheeseBatches";
import { fetchMilkBatches } from "@/util/requests/milkBatches";
import { fetchCheeseTypes } from "@/util/requests/cheeseTypes";
import { fetchSuppliers } from "@/util/requests/suppliers";

export async function getSuppliersAction() {
    return fetchSuppliers();
}

export async function getCheeseBatchOptionsAction() {
    const [milkBatches, cheeseTypes] = await Promise.all([
        fetchMilkBatches(),
        fetchCheeseTypes()
    ]);

    return { milkBatches, cheeseTypes };
}

export async function addCheeseBatchAction(_previousState, formData) {
    const numberOrUndefined = (name) => {
        const value = formData.get(name);
        return value ? Number(value) : undefined;
    };

    try {
        await addCheeseBatch({
            milkBatchId: Number(formData.get("milkBatchId")),
            cheeseTypeId: Number(formData.get("cheeseTypeId")),
            weight: numberOrUndefined("weight"),
            location: formData.get("location")
        });
        return { message: "Варка сохранена.", success: true };
    } catch (error) {
        return {
            message: error instanceof Error ? error.message : "Не удалось сохранить варку.",
            success: false
        };
    }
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

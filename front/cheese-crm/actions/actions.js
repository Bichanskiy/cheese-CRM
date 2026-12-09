"use server";

import { revalidatePath } from "next/cache";
import { addMilkBatch } from "@/util/requests/milkBatches";
import { addCheeseBatch } from "@/util/requests/cheeseBatches";
import { fetchMilkBatches } from "@/util/requests/milkBatches";
import { fetchCheeseTypes } from "@/util/requests/cheeseTypes";
import { fetchSuppliers } from "@/util/requests/suppliers";

function actionErrorMessage(error, fallback) {
    if (error && error.name === "ZodError") return "Проверьте правильность заполнения полей формы.";
    return error instanceof Error && error.message ? error.message : fallback;
}

export async function getSuppliersAction(token) {
    try {
        const suppliers = await fetchSuppliers(token);
        return suppliers;
    }
    catch (error) {
        throw new Error(actionErrorMessage(error, "Не удалось загрузить поставщиков."));
    }
}

export async function getCheeseBatchOptionsAction(token) {
    try {
        const [milkBatches, cheeseTypes] = await Promise.all([
            fetchMilkBatches(token),
            fetchCheeseTypes(token)
        ]);

        return { milkBatches, cheeseTypes };
    }
    catch (error) {
        throw new Error(actionErrorMessage(error, "Не удалось загрузить данные для формы."));
    }
}

export async function addCheeseBatchAction(token, _previousState, formData) {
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
        }, token);
        revalidatePath("/view");
        revalidatePath("/batch");
        return { message: "Варка сохранена.", success: true };
    } catch (error) {
        return {
            message: actionErrorMessage(error, "Не удалось сохранить варку."),
            success: false
        };
    }
}

export async function addMilkBatchAction(token, _previousState, formData) {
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
        }, token);
        revalidatePath("/journal");
        revalidatePath("/view");
        return { message: "Приёмка сохранена.", success: true };
    } catch (error) {
        return {
            message: actionErrorMessage(error, "Не удалось сохранить приёмку."),
            success: false
        };
    }
}

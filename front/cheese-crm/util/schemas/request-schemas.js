import { z } from "zod"
import { decimal,  localDateTime} from "@/util/z-utils"

const userLoginSchema = z.object({
    login: z.string().trim().min(1, "Укажите логин").max(100, "Логин не должен превышать 100 символов"),
    password: z.string().min(1, "Укажите пароль")
})

export const loginRequestSchema = userLoginSchema

export const createUserRequestSchema = userLoginSchema.extend({
    role: z.enum(["admin", "employee"], "Выберите допустимую роль")
})


export const milkBatchRequestSchema = z.object({
    supplierId: z.number().int().positive("Choose the supplier"),
    acceptanceDate: localDateTime.nullish(),
    volume: decimal(10, 2).positive("Volume must be greater than 0"),
    temperature: decimal(4, 1).nullish(),
    fatPercentage: decimal(4, 2).min(0, "Fat percentage cannot be negative").max(100, "Fat percentage cannot be higher than 100%").nullish(),
    proteinPercentage: decimal(4, 2).min(0, "Protein percentage cannot be negative").max(100, "Protein percentage cannot be higher than 100%").nullish(),
    acidity: decimal(5, 2).min(0, "Acidity cannot be negative").nullish()
}) 


export const cheeseBatchRequestSchema = z.object({
    milkBatchId: z.number().int().positive("Choose milk batch"),
    cheeseTypeId: z.number().int().positive("Choose cheese type"),
    weight: decimal(10, 2).nonnegative("Weight must be non negative"),
    location: z.string().trim().min(1, "Choose location").max(255)
})

export const cheeseBatchUpdateRequestSchema = z.object({
    weight: decimal(10, 2).positive("Weight must be greater than 0"),
    location: z.string().trim().min(1, "Choose location").max(255)
})

export const affinageRuleRequestSchema = z.object({
    cheeseTypeId: z.number().int().positive("Choose cheese type"),
    actionName: z.string().trim().min(1, "Укажите операцию").max(255, "Слишком длинное название операции"),
    repeat: z.number().int().min(1, "Повторение должно быть не меньше 1 дня")
})
export const affinageRuleUpdateRequestSchema = affinageRuleRequestSchema


export const cheeseTypeRequestSchema = z.object({
    name: z.string().trim().min(1, "Please give a type").max(100, "Название не должно превышать 100 символов")
})
export const cheeseTypeUpdateRequestSchema = cheeseTypeRequestSchema

export const supplierRequestSchema = z.object({
    name: z.string().trim().min(1, "Please give a supplier").max(255, "Название не должно превышать 255 символов")
})
export const supplierUpdateRequestSchema = supplierRequestSchema
export const milkBatchUpdateRequestSchema = milkBatchRequestSchema


export const taskRequestSchema = z.object({
    cheeseBatchId: z.number().int().positive("Choose cheese batch"),
    actionName: z.string().trim().min(1, "Укажите операцию").max(255, "Слишком длинное название операции"),
    plannedDate: z.iso.date("Choose planned date"),
    repeatDays: z.number().int("Повторение должно быть целым числом").min(1, "Повторение не может быть меньше 1 дня").max(3650, "Повторение не может быть больше 3650 дней"),
    executedById: z.number().int().positive("Choose executor").nullish()
})
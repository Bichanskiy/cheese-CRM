import { number, z } from "zod"

export const cheeseTypeResponseSchema = z.object({
    id: z.number().int(),
    name: z.string()
})
export const cheeseTypesResponseSchema = z.array(cheeseTypeResponseSchema)


export const supplierResponseSchema = z.object({
    id: number().int(),
    name: z.string()
})
export const suppliersResponseSchema = z.array(supplierResponseSchema)


export const userResponseSchema = z.object({
    id: z.number().int(),
    login: z.string(),
    role: z.string()
})
export const usersReponseSchema = z.array(userResponseSchema)


export const milkBatchResponseSchema = z.object({
    id: z.number().int().positive(),
    supplier: supplierResponseSchema,
    acceptanceDate: z.iso.datetime({local: true}),
    volume: z.number(),
    temperature: z.number().nullable,
    fatPercentage: z.number().nullable,
    proteinPercentage: z.number().nullable,
    acidity: z.number().nullable
})
export const milkBatchesResponseSchema = z.array(milkBatchResponseSchema)


export const affinageRuleResponseSchema = z.object({
    id: number().int(),
    cheeseType: cheeseTypesSchema,
    actionName: z.string(),
    repeat: z.number().int()
})
export const affinageRulesResponseSchema = z.array(affinageRuleSchema)


export const cheeseBatchResponseSchema = z.object({
    id: z.number().int().positive(),
    milkBatch: milkBatchResponseSchema,
    cheeseType: cheeseTypeResponseSchema,
    productionDate: z.iso.date({local: true}),
    weight: z.number(),
    location: z.string()
})
export const cheeseBatchesResponseSchema = z.array(cheeseBatchResponseSchema)


export const taskLogResponseSchema = z.object({
    id: z.number().int().positive(),
    cheeseBatch: cheeseBatchResponseSchema,
    affinageRule: affinageRuleSchema,
    plannedDate: z.iso.date({local: true}),
    status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]),
    executionDateTime: z.iso.datetime({local: true}),
    executedBy: userResponseSchema
})
export const taskLogsResponseSchema = z.array(taskLogResponseSchema)
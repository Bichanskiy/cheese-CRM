import { z } from "zod"
import { sessionTokenSchema } from "@/util/z-utils"

export const cheeseTypeResponseSchema = z.object({
    id: z.number().int(),
    name: z.string()
})
export const cheeseTypesResponseSchema = z.array(cheeseTypeResponseSchema)


export const supplierResponseSchema = z.object({
    id: z.number().int(),
    name: z.string()
})
export const suppliersResponseSchema = z.array(supplierResponseSchema)


export const userResponseSchema = z.object({
    id: z.number().int(),
    login: z.string(),
    role: z.string()
})
export const currentUserResponseSchema = z.object({
    role: z.string()
})
export const usersResponseSchema = z.array(userResponseSchema)
export const sessionTokenResponseSchema = sessionTokenSchema


export const milkBatchResponseSchema = z.object({
    id: z.number().int().positive(),
    supplier: supplierResponseSchema,
    acceptanceDate: z.iso.datetime({local: true}),
    volume: z.number(),
    temperature: z.number().nullable(),
    fatPercentage: z.number().nullable(),
    proteinPercentage: z.number().nullable(),
    acidity: z.number().nullable()

})
export const milkBatchesResponseSchema = z.array(milkBatchResponseSchema)


export const affinageRuleResponseSchema = z.object({
    id: z.number().int(),
    cheeseType: cheeseTypeResponseSchema,
    actionName: z.string(),
    repeat: z.number().int()
})
export const affinageRulesResponseSchema = z.array(affinageRuleResponseSchema)


export const cheeseBatchResponseSchema = z.object({
    id: z.number().int().positive(),
    milkBatch: milkBatchResponseSchema,
    cheeseType: cheeseTypeResponseSchema,
    productionDate: z.iso.date(),
    weight: z.number(),
    location: z.string()
})
export const cheeseBatchesResponseSchema = z.array(cheeseBatchResponseSchema)

export const taskLogResponseSchema = z.object({
    id: z.number().int().positive(),
    cheeseBatch: cheeseBatchResponseSchema,
    affinageRule: affinageRuleResponseSchema,
    plannedDate: z.iso.date(),
    status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]),
    executionTime: z.iso.datetime({local: true}).nullable(),
    executedBy: userResponseSchema.nullable()
})
export const taskLogsResponseSchema = z.array(taskLogResponseSchema)
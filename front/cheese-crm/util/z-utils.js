import { z } from "zod"

export const decimal = (precision, scale) => {
    const max = Math.pow(10, precision - scale) - Math.pow(10, -scale)

    return z
    .number({error: "Should be a number"})
    .max(max, `Maximum ${max}`)
    .refine(
        (v) => Math.abs(Math.round(v * 10 ** scale) - v * 10 ** scale) < 1e-9,
        `No more than ${scale} decimal places`
    )
}

export const localDateTime = z.string().regex(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,9})?)?$/,
    "Format: YYYY-MM-DDTHH:mm[:ss]"
  )


export const taskStatusLabels = {
  PENDING: "ожидается",
  IN_PROGRESS: "в выполнении",
  COMPLETED: "выполнено",
}


export const idSchema = z.number().int().positive();
export const sessionTokenSchema = z.uuid();
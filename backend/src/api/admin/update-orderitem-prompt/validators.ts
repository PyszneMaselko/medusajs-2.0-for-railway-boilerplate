import { z } from "zod"

export const PutAdminUpdateOrderitemPrompt = z.object({
    id: z.string(),
    prompt: z.string(),
})
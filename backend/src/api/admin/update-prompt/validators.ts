import { z } from "zod"

export const PutAdminUpdatePrompt = z.object({
    id: z.string(),
    prompt: z.string(),
})
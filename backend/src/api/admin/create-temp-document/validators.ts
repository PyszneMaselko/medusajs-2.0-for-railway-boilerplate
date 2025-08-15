import { z } from "zod"

export const PostAdminCreateTempDocument = z.object({
    documentPrompt: z.string().nonempty(),
})
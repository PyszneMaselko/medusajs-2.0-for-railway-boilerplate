import { z } from "zod"

export const PostAdminCreatePrompt = z.object({
  prompt: z.string().nonempty(),
})
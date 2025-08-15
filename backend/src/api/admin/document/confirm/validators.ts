import { z } from "zod"

export const PostAdminUpdateDocumentStatus = z.object({
    id: z.string().nonempty(),
})
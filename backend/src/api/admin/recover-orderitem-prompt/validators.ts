import { z } from "zod"

export const PostAdminRecoverOrderitemPrompt = z.object({
    orderitem_id: z.string(),
    product_id: z.string(),
    customAttributes: z.record(z.string().optional()),
})
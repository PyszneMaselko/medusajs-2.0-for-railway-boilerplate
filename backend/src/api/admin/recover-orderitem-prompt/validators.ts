import { z } from "zod"

export const PostAdminRecoverOrderitemPrompt = z.object({
    orderitem_id: z.string().nonempty(),
    product_id: z.string().nonempty(),
    customAttributes: z.record(z.string().optional()),
})
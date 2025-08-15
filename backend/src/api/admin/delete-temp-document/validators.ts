import { z } from "zod"

export const DeleteAdminDeleteTempDocument = z.object({
    id: z.string().nonempty(),
})
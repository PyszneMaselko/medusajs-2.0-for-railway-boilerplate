import {
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { linkfetchedOrderitemPromptWorkflow } from "../../../workflows/orderitem-prompt/link-fetched-orderitem-prompt"
import { z } from "zod"
import { PostAdminRecoverOrderitemPrompt } from "./validators"

type PostAdminRecoverOrderitemPromptType = z.infer<typeof PostAdminRecoverOrderitemPrompt>
  
  export const POST = async (
    req: MedusaRequest<PostAdminRecoverOrderitemPromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await linkfetchedOrderitemPromptWorkflow(req.scope)
      .run({
        input: req.validatedBody,
      })
  
    res.json( result )
  }
import {
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import { updateOrderitemPromptWorkflow } from "../../../workflows/orderitem-prompt/update-orderitem-prompt"
import { z } from "zod"
import { PutAdminUpdateOrderitemPrompt } from "./validators"

type PutAdminUpdateOrderitemPromptType = z.infer<typeof PutAdminUpdateOrderitemPrompt>
  
  export const PUT = async (
    req: MedusaRequest<PutAdminUpdateOrderitemPromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await updateOrderitemPromptWorkflow(req.scope)
      .run({
        input: req.validatedBody,
      })
  
    res.json( result )
  }
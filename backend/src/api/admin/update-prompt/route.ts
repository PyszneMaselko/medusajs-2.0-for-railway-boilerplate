import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import { 
    updatePromptWorkflow,
  } from "../../../workflows/prompts/update-prompt"
import { z } from "zod"
import { PutAdminUpdatePrompt } from "./validators"

type PutAdminUpdatePromptType = z.infer<typeof PutAdminUpdatePrompt>
  
  export const PUT = async (
    req: MedusaRequest<PutAdminUpdatePromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await updatePromptWorkflow(req.scope)
      .run({
        input: req.validatedBody,
      })
  
    res.json( result )
  }
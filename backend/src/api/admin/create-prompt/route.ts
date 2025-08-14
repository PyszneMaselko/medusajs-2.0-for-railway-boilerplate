import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import { 
    createPromptWorkflow,
  } from "../../../workflows/prompts/create-prompt"
  // ...
import { z } from "zod"
import { PostAdminCreatePrompt } from "./validators"

type PostAdminCreatePromptType = z.infer<typeof PostAdminCreatePrompt>
  
  export const POST = async (
    req: MedusaRequest<PostAdminCreatePromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await createPromptWorkflow(req.scope)
      .run({
        input: req.validatedBody,
      })
  
    res.json({ prompt: result })
  }
import {
    MedusaRequest,
    MedusaResponse,
} from "@medusajs/framework/http"
import repromptDocumentWorkflow from "../../../workflows/documents/reprompt-document"
import { z } from "zod"
import { PutAdminRepromptOrderitemDocument } from "./validators"

type PutAdminUpdateOrderitemPromptType = z.infer<typeof PutAdminRepromptOrderitemDocument>
  
  export const PUT = async (
    req: MedusaRequest<PutAdminUpdateOrderitemPromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await repromptDocumentWorkflow(req.scope)
      .run({
        input: req.validatedBody,
      })
  
    res.json( result )
  }
import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import 
    updateDocumentStatus from "../../../../workflows/documents/update-document-status"
import { z } from "zod"
import { PostAdminUpdateDocumentStatus } from "../confirm/validators"

type PutAdminUpdatePromptType = z.infer<typeof PostAdminUpdateDocumentStatus>
  
  export const POST = async (
    req: MedusaRequest<PutAdminUpdatePromptType>,
    res: MedusaResponse
  ) => {
    const { result } = await updateDocumentStatus(req.scope)
      .run({
        input: {
            documentID: req.validatedBody.id,
            status: "Sent"
        }
      })
  
    res.json( result )
  }
import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import createTempDocumentWorkflow from "../../../workflows/documents/create-temp-document"
  // ...
import { z } from "zod"
import { PostAdminCreateTempDocument } from "./validators"

type PostAdminCreateTempDocumentType = z.infer<typeof PostAdminCreateTempDocument>
  
  export const POST = async (
    req: MedusaRequest<PostAdminCreateTempDocumentType>,
    res: MedusaResponse
  ) => {
    const { result } = await createTempDocumentWorkflow(req.scope)
      .run({
        input: { documentPrompt: req.validatedBody.documentPrompt }
      })
  
    res.json({ document: result })
  }
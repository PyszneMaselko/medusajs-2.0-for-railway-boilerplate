import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import deleteTempDocumentWorkflow from "../../../workflows/documents/delete-document"
  // ...
import { z } from "zod"
import { DeleteAdminDeleteTempDocument } from "./validators"

type PostAdminCreateTempDocumentType = z.infer<typeof DeleteAdminDeleteTempDocument>
  
  export const DELETE = async (
    req: MedusaRequest<PostAdminCreateTempDocumentType>,
    res: MedusaResponse
  ) => {
    const { result } = await deleteTempDocumentWorkflow(req.scope)
      .run({
        input: { id: req.validatedBody.id }
      })
  
    res.json({ document: result })
  }
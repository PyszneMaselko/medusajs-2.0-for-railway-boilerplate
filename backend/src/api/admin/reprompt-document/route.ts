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
      input: {
        orderItemID: req.validatedBody.orderItemID,
        document: {
            id: req.validatedBody.document.id,
            docx_file_id: req.validatedBody.document.docx_file_id,
            docx_file_url: req.validatedBody.document.docx_file_url,
            pdf_file_id: req.validatedBody.document.pdf_file_id,
            pdf_file_url: req.validatedBody.document.pdf_file_url,
            status: req.validatedBody.document.status,
            is_temporary: req.validatedBody.document.is_temporary,
            chat_history: req.validatedBody.document.chat_history,
            created_at: req.validatedBody.document.created_at,
            updated_at: req.validatedBody.document.updated_at,
            deleted_at: req.validatedBody.document.deleted_at,
        },
        orderitemPrompt: req.validatedBody.orderitemPrompt,
      }
    })

  res.json(result)
}
import {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { sendDocumentNotificationWorkflow } from "../../../workflows/notifications/send-document-notification"
// ...
import { z } from "zod"
import { PostAdminSendDocumentNotification } from "./validators"

type PostAdminSendDocumentNotificationType = z.infer<typeof PostAdminSendDocumentNotification>

export const POST = async (
  req: MedusaRequest<PostAdminSendDocumentNotificationType>,
  res: MedusaResponse
) => {
  const { result } = await sendDocumentNotificationWorkflow(req.scope)
    .run({
      input: {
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
        email: req.validatedBody.email,
        customLines: req.validatedBody.customLines,
      }
    })

  res.json({ notification: result })
}
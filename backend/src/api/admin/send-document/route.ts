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
        input: req.validatedBody
      })
  
    res.json({ notification: result })
  }
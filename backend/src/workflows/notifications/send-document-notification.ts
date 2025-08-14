import {
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { sendDigitalOrderNotificationStep } from "./steps/send-document-notification-step"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document } from "../../modules/documents/models/document"

type SendDocumentWorkflowInput = {
  document: InferTypeOf<typeof Document>,
  email: string,
  customLines: string[],
}

export const sendDocumentNotificationWorkflow = createWorkflow(
  "send-document-notification-workflow",
  ({ document, email, customLines }: SendDocumentWorkflowInput) => {

    const notification = sendDigitalOrderNotificationStep({
      customLines: customLines,
      email: email,
      document: document,
    })

    return new WorkflowResponse(
      notification
    )
  }
)
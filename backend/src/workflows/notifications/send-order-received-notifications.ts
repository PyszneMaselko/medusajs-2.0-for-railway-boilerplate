import {
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import { sendDigitalOrderNotificationStep } from "./steps/send-document-notification-step"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document } from "../../modules/documents/models/document"
import { sendOrderReceivedNotificationStep } from "./steps/send-order-received-notification-step"
import { sendOrderConfirmationNotificationStep } from "./steps/send-order-confirmation-notification-step"

type SendDocumentWorkflowInput = {
    orderID: string
}

export const sendOnOrdedReceivedNotificationsWorkflow = createWorkflow(
  "send-orderd-received-notification-workflow",
  ({ orderID }: SendDocumentWorkflowInput) => {

    const notificationReceived = sendOrderReceivedNotificationStep({orderID})
    const notificationConfirmed = sendOrderConfirmationNotificationStep({orderID})

    // return new WorkflowResponse(
    //   notification
    // )
  }
)
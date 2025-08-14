import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  INotificationModuleService,
} from "@medusajs/framework/types"
import { ModuleRegistrationName } from "@medusajs/framework/utils"
import { Document } from "../../../modules/documents/models/document"
import { InferTypeOf, Attachment } from "@medusajs/framework/types"

type SendDigitalOrderNotificationStepInput = {
  customLines: string[], //OrderWithDocument
  email: string
  document: InferTypeOf<typeof Document>
}

export const sendDigitalOrderNotificationStep = createStep(
  "send-digital-order-notification-step",
  async ({
    customLines, email, document
  }: SendDigitalOrderNotificationStepInput,
    { container }) => {
    const notificationModuleService: INotificationModuleService = container
      .resolve(ModuleRegistrationName.NOTIFICATION)

    // TODO get attachments !!! edytujemy "@medusajs/notification-sendgrid/dist/services/sendgrid.js" aby Attachments działało
    const attachments: Attachment[] = []
    
    const pdfFileReq = await fetch(document.pdf_file_url);
    const pdfArrayBuffer = await pdfFileReq.arrayBuffer();
    const pdfBuffer = Buffer.from(pdfArrayBuffer);

    const docxFileReq = await fetch(document.docx_file_url);
    const docxArrayBuffer = await docxFileReq.arrayBuffer();
    const docxBuffer = Buffer.from(docxArrayBuffer);

    const pdfAttachmentDraft: Attachment = {
      content: pdfBuffer.toString("base64"),
      filename: "Testowa_Umowa.pdf",
      disposition: "attachment",
    }

    const docxAttachmentDraft: Attachment = {
      content: docxBuffer.toString("base64"),
      filename: "Testowa_Umowa.docx",
      disposition: "attachment",
    }

    attachments.push(pdfAttachmentDraft);
    attachments.push(docxAttachmentDraft);

    const notification = await notificationModuleService.createNotifications({
      to: email,
      template: "d-e509a5126c5e4f74a0c92d8fa174b1f6",
      channel: "email",
      
      data: {
        customLines: customLines,
        document: document,
        attachments: attachments,
      },
    })

    return new StepResponse(notification)

  }
)
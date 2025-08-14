import { createWorkflow, WorkflowResponse } from "@medusajs/framework/workflows-sdk"
import sendToS3Workflow from "./sendtos3"
import generateAIInput from "./steps/generate-ai-input"
import generateDOCXFile from "./steps/generate-docx-file"
import { OrderWithDocument } from "../types/global"
import { createDocumentWorkflow } from "./documents/create-document"
import createDocumentLink from "./steps/create-orderitem-document-link"
import { linkfetchedOrderitemPromptWorkflow } from "./orderitem-prompt/link-fetched-orderitem-prompt"
import createPdfFromDocx from "./documents/create-pdf-from-docx"
import updateOrderItemPromptStep from "../workflows/orderitem-prompt/steps/update-orderitem-prompt-step"
import updateDocumentChatHistoryStep from "../workflows/documents/steps/update-document-prompthistory-step"

export type WorkflowInput = {
  customAttributes: Record<string, string | undefined>,
  orderItemID: string,
  orderWithDocument: OrderWithDocument,
}
  
  const createDOCXWorkflow = createWorkflow(
    {
      name: "create-docx",
      // retentionTime: 99999,
      // store: true,
    },
    (input: WorkflowInput) => {

    const orderitemPrompt = linkfetchedOrderitemPromptWorkflow.runAsStep({
      input: {
        orderitem_id: input.orderWithDocument.id,
        product_id: input.orderWithDocument.product_id || undefined,
        customAttributes: input.customAttributes
      }
    })

    const generatedData = generateAIInput({
      prompt: orderitemPrompt.prompt
    });

    const docxFileContentBinary = generateDOCXFile(generatedData);
      const docxResultFileArr = sendToS3Workflow
      .runAsStep({
        input: {
          contentBinary: docxFileContentBinary,
          fileName: "plik.docx",
          mimeTypeString: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        }
      })

      const pdfResultFileArr = createPdfFromDocx.runAsStep({
        input: {
          fileKey: docxResultFileArr.fileDataArray[0].id,
        },
      })

      const createdDoc = createDocumentWorkflow.runAsStep({
        input: {
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "AI generated",
        is_temporary: false,
        first_prompt: orderitemPrompt.prompt,
        }
      })

      const updatedDoc = updateDocumentChatHistoryStep({
        id: createdDoc.id,
        response: generatedData,
      })

      const createdLink = createDocumentLink({
        orderItemID: input.orderItemID,
        documentID: createdDoc.id
      })

      return new WorkflowResponse({
          message: createdLink,
        })
    }
  
  )
  
  export default createDOCXWorkflow
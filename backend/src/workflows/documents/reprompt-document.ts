import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import sendToS3Workflow from "../sendtos3"
import createPdfFromDocx from "./create-pdf-from-docx"
import { OrderWithDocument } from "../../types/global"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"
import {
  useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import updateDocumentStep from "./steps/update-document-step"
import generateAIInput from "../steps/generate-ai-input"
import generateDOCXFile from "../steps/generate-docx-file"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document as DocumentType } from "../../modules/documents/models/document"
import { createDocumentStep } from "./steps/create-document-step"
import createDocumentLink from "../steps/create-orderitem-document-link"
import updateOrderItemPromptStep from "../orderitem-prompt/steps/update-orderitem-prompt-step"
import updateDocumentChatHistoryStep from "./steps/update-document-prompthistory-step"

type WorkflowInput = {
  orderItemID?: string,
  orderitemPrompt: string,
  document: InferTypeOf<typeof DocumentType> | undefined,
}

const repromptDocumentWorkflow = createWorkflow(
  {
    name: "reprompt-document",
    // retentionTime: 99999,
    // store: true,
  },
  (input: WorkflowInput) => {

    const generatedData = generateAIInput({
      prompt: input.orderitemPrompt, document_id: input.document?.id
      // orderitem_prompt_ID: input.orderitem_prompt_ID
    });

    const updatedDocument2 = when(
      input,
      (input) => {
        return input.document !== undefined
      }).then(() => {
        if (input.document) {
          const result = updateDocumentChatHistoryStep({
            id: input.document.id, response: generatedData,
          })
        }
      })

    const docxFileContentBinary = generateDOCXFile(generatedData);

    const docxResultFileArr = sendToS3Workflow
      .runAsStep({
        input: {
          contentBinary: docxFileContentBinary,
          fileName: "test.docx",
          mimeTypeString: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        }
      })

    const pdfResultFileArr = createPdfFromDocx.runAsStep({
      input: {
        fileKey: docxResultFileArr.fileDataArray[0].id,
      },
    })


    const deleteResult = when(
      input,
      (input) => {
        return input.document != undefined
      }
    ).then(() => {
      const deleteFilesResult = deleteFilesWorkflow.runAsStep({
        input: {
          ids: [input.document?.docx_file_id || "",
          input.document?.pdf_file_id || ""
          ]
        }
      })
      return deleteFilesResult
    })

    const resultCreate = when(
      input,
      (input) => {
        return input.document == undefined && input.orderItemID != undefined
      }
    ).then(() => {
      const stepResult = createDocumentStep({
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "AI generated",
        is_temporary: false,
      })

      if (input.orderItemID) {
        const createdLink = createDocumentLink({
          orderItemID: input.orderItemID,
          documentID: stepResult.id
        })
      }


      return stepResult
    })


    const resultUpdate = when(
      input,
      (input) => {
        return input.document != undefined
      }
    ).then(() => {
      const updatedDoc = updateDocumentStep({
        id: input.document?.id || undefined,
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "AI generated"
      })
      return updatedDoc
    })

    return new WorkflowResponse({
      message: resultUpdate ? resultUpdate : resultCreate,
    })
  }
)

export default repromptDocumentWorkflow
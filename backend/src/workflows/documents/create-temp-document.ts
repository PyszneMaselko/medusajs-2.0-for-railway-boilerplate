import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import sendToS3Workflow from "../sendtos3"
import createPdfFromDocx from "./create-pdf-from-docx"
import { OrderWithDocument } from "../../types/global"
import { createDocumentWorkflow } from "./create-document"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"
import {
  useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import updateDocumentStep from "./steps/update-document-step"
import generateAIInput from "../steps/generate-ai-input"
import generateDOCXFile from "../steps/generate-docx-file"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"
import updateDocumentChatHistoryStep from "./steps/update-document-prompthistory-step"

export type WorkflowInput = {
  documentPrompt: string,
}

const createTempDocumentWorkflow = createWorkflow(
  {
    name: "create-temp-document",
    // retentionTime: 99999,
    // store: true,
  },
  (input: WorkflowInput) => {

    const generatedData = generateAIInput({
      prompt: input.documentPrompt, 
    });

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


    const createdDoc = createDocumentWorkflow.runAsStep({
      input: {
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "AI generated",
        is_temporary: true,
        first_prompt: input.documentPrompt,
      }
    })

    const updatedDoc = updateDocumentChatHistoryStep({id: createdDoc.id, response: generatedData})

    return new WorkflowResponse({
      message: createdDoc,
    })
  }
)

export default createTempDocumentWorkflow
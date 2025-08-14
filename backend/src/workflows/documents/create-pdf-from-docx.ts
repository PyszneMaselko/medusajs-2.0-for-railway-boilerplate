import { createPdfFromDocxStep } from "./steps/docx-pdf-step"
import sendToS3Workflow from "../sendtos3"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  
const createPdfFromDocx = createWorkflow(
    "create-pdf-from-docx",
    (input: {fileKey: string}) => {
      const document = createPdfFromDocxStep(input.fileKey)
            const resultFileArr = sendToS3Workflow
            .runAsStep({
              input: {
                contentBinary: document,
                fileName: "test.pdf",
                mimeTypeString: "application/pdf",
              }
            })
      return new WorkflowResponse(resultFileArr)
    }
)

export default createPdfFromDocx
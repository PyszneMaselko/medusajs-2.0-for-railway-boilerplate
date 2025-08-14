import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { createWorkflow, WorkflowResponse, transform } from "@medusajs/framework/workflows-sdk"
import { uploadFilesWorkflow } from "@medusajs/medusa/core-flows"

type WorkflowInput = {
    contentBinary: string,
    fileName: string,
    mimeTypeString: string,
  }
  
  const sendToS3Workflow = createWorkflow(
    "send-bucket",
    (input: WorkflowInput) => {

      const result = uploadFilesWorkflow
      .runAsStep({
        input: {
          files: [{
            filename: input.fileName,
            mimeType: input.mimeTypeString,
            content: input.contentBinary,
            access: "private"
          }]
        }
      })
      
      return new WorkflowResponse({
          fileDataArray: result,
      })
    }
  
  )
  
  export default sendToS3Workflow
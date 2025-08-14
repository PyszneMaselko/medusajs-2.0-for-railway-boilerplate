import { getOrdersListWorkflow } from "@medusajs/medusa/core-flows"
import { CreateDoucumentInput } from "../../types/global"
import { createWorkflow, WorkflowResponse, } from "@medusajs/framework/workflows-sdk"
  
  
  export const getDocumentWorkflow = createWorkflow(
    "get-document",
    (input: CreateDoucumentInput) => {
      const result = getOrdersListWorkflow
        .runAsStep({
          input: {
            fields: ["*"]
          }
        })
  
        return new WorkflowResponse(result)
    }
  )
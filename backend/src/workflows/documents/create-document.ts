import { createDocumentStep } from "./steps/create-document-step"
import { CreateDoucumentInput } from "../../types/global"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  
  export const createDocumentWorkflow = createWorkflow(
    "create-document",
    (input: CreateDoucumentInput) => {
      const document = createDocumentStep(input)
      return new WorkflowResponse(document)
    }
  )
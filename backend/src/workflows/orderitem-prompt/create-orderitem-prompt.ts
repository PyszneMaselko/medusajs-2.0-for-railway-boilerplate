import createPromptStep from "./steps/create-orderitem-prompt"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  type CreateOrderitemPromptWorkflowInput = {
    prompt: string
  }
  
  export const createOrderitemPromptWorkflow = createWorkflow(
    "create-orderitem-prompt",
    (input: CreateOrderitemPromptWorkflowInput) => {
      const prompt = createPromptStep(input)
  
      return new WorkflowResponse(prompt)
    }
  )
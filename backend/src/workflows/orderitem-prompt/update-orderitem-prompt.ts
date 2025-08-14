import updateOrderItemPromptStep from "./steps/update-orderitem-prompt-step"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  type UpdatePromptWorkflowInput = {
    id: string
    prompt: string
  }
  
  export const updateOrderitemPromptWorkflow = createWorkflow(
    "update-orderitem-prompt",
    (input: UpdatePromptWorkflowInput) => {
      const prompt = updateOrderItemPromptStep(input)
  
      return new WorkflowResponse(prompt)
    }
  )
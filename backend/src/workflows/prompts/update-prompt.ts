import updatePromptStep from "./steps/update-prompt-step"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  type UpdatePromptWorkflowInput = {
    id: string
    prompt: string
  }
  
  export const updatePromptWorkflow = createWorkflow(
    "update-prompt",
    (input: UpdatePromptWorkflowInput) => {
      const prompt = updatePromptStep(input)
  
      return new WorkflowResponse(prompt)
    }
  )
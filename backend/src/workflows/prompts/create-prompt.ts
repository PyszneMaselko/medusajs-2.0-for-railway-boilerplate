import createPromptStep from "./steps/create-prompt-step"
import {
    createWorkflow,
    WorkflowResponse,
  } from "@medusajs/framework/workflows-sdk"
  
  type CreatePromptWorkflowInput = {
    prompt: string
  }
  
  export const createPromptWorkflow = createWorkflow(
    "create-prompt",
    (input: CreatePromptWorkflowInput) => {
      const prompt = createPromptStep(input)
  
      return new WorkflowResponse(prompt)
    }
  )
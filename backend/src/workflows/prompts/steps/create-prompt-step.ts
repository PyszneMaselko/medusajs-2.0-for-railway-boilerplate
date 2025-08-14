import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { PROMPTS_MODULE } from "../../../modules/prompts"
import PromptsModuleService from "../../../modules/prompts/service"

export type CreatePromptStepInput = {
  prompt: string
}

const createPromptStep = createStep(
  "create-prompt-step",
  async (input: CreatePromptStepInput, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

    const prompt = await promptsModuleService.createPrompts(input)

    return new StepResponse(prompt, prompt.id)
  },
  async (id: string, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

    await promptsModuleService.deletePrompts(id)
  }
)

export default createPromptStep
import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { PROMPTS_MODULE } from "../../../modules/prompts"
import PromptsModuleService from "../../../modules/prompts/service"

export type CreateOrderitemPromptStepInput = {
  prompt: string
}

const createOrderitemPromptStep = createStep(
  "create-orderitem-prompt-step",
  async (input: CreateOrderitemPromptStepInput, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

    const prompt = await promptsModuleService.createOrderitemPrompts({
      prompt: input.prompt,
    })

    return new StepResponse(prompt, prompt.id)
  },
  async (id: string, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

    await promptsModuleService.deleteOrderitemPrompts(id)
  }
)

export default createOrderitemPromptStep
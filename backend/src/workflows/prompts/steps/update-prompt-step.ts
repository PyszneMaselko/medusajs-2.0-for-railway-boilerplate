import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { PROMPTS_MODULE } from "../../../modules/prompts"
import PromptsModuleService from "../../../modules/prompts/service"

export type CreatePromptStepInput = {
    id: string
    prompt: string
}

const updatePromptStep = createStep(
  "update-prompt-step",
  async (input: CreatePromptStepInput, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

    const newPrompt = await promptsModuleService.updatePrompts({
        id: input.id,
        prompt: input.prompt,
    })

    return new StepResponse(newPrompt)
  },
)

export default updatePromptStep
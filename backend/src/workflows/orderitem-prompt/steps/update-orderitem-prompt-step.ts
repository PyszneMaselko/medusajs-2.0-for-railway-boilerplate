import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { PROMPTS_MODULE } from "../../../modules/prompts"
import PromptsModuleService from "../../../modules/prompts/service"
import { Entities } from "../../../types/global"
import { responsePathAsArray } from "@medusajs/framework/utils"

export type StepInput = {
  id: string
  prompt: string
}

const updateOrderItemPromptStep = createStep(
  "update-orderitem-prompt-step",
  async (input: StepInput, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
    )

      const newOrderitemPrompt = await promptsModuleService.updateOrderitemPrompts({
        id: input.id,
        prompt: input.prompt,
      })

      return new StepResponse(newOrderitemPrompt)

    }
)

export default updateOrderItemPromptStep

import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { InferTypeOf } from "@medusajs/framework/types"
import { OrderitemPrompt } from "../../../modules/prompts/models/orderitem-prompt"
import { ProductDTO } from "@medusajs/framework/types"

import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { Modules } from "@medusajs/framework/utils"
import { PROMPTS_MODULE } from "../../../modules/prompts"
import PromptModuleService from "../../../modules/prompts/service"

type StepInput = {
  orderitem_id: string,
  orderitem_prompt_id: string | undefined,
}

type ProductWithPrompt = ProductDTO & {
  prompt?: InferTypeOf<typeof OrderitemPrompt>;
};

const linkOrderitemPrompt = createStep(
  "link-orderitem-prompt-step",
  async (input: StepInput, { container }) => {

    //LINK
    const link = container.resolve(ContainerRegistrationKeys.LINK)
    const documentModuleService: PromptModuleService = container.resolve(
      PROMPTS_MODULE
    )

    link.create({
      [Modules.ORDER]: {
        order_line_item_id: input.orderitem_id,
      },
      [PROMPTS_MODULE]: {
        orderitem_prompt_id: input.orderitem_prompt_id,
      },
    })
  }
)

export default linkOrderitemPrompt;
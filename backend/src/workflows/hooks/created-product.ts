import { createProductsWorkflow } from "@medusajs/medusa/core-flows"
import { StepResponse } from "@medusajs/framework/workflows-sdk"
import { Modules } from "@medusajs/framework/utils"
import { LinkDefinition } from "@medusajs/framework/types"
import { PROMPTS_MODULE } from "../../modules/prompts"
import PromptsModuleService from "../../modules/prompts/service"
import { createPromptWorkflow } from "../prompts/create-prompt"


createProductsWorkflow.hooks.productsCreated(
  (async ({ products, additional_data }, { container }) => {
    const promptsModuleService: PromptsModuleService = container.resolve(
      PROMPTS_MODULE
  )
    let prompt_id: string
    // No Additional data passed -> init with prompt "-"
    if (!additional_data?.prompt_id) {
      const newPrompt = await createPromptWorkflow.run({input: {
        prompt: "-",
      }})
      prompt_id = newPrompt.result.id
      // return new StepResponse([], [])
    } else {
      prompt_id = additional_data.prompt_id as string
    }
    // Additional data passed -> init with additional data
    // if the brand doesn't exist, an error is thrown.
    // await promptsModuleService.retrievePrompt(additional_data.prompt_id as string)

    // TODO link brand to product
    const link = container.resolve("link")
    const logger = container.resolve("logger")

    const links: LinkDefinition[] = []

for (const product of products) {
  links.push({
    [Modules.PRODUCT]: {
      product_id: product.id,
    },
    [PROMPTS_MODULE]: {
      prompt_id: prompt_id,
    },
  })
}

await link.create(links)

logger.info("Linked prompt to products")

return new StepResponse(links, links)
  }),
  (async (links, { container }) => {
    if (!links?.length) {
      return
    }

    const link = container.resolve("link")

    await link.dismiss(links)
  })
)
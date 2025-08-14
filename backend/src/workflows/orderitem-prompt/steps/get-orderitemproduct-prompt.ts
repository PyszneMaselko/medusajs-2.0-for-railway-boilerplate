
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import { InferTypeOf } from "@medusajs/framework/types"
import { OrderitemPrompt } from "../../../modules/prompts/models/orderitem-prompt"
import { ProductDTO } from "@medusajs/framework/types"

type StepInput = {
  product_id: string | undefined,
}

type ProductWithPrompt = ProductDTO & {
  prompt?: InferTypeOf<typeof OrderitemPrompt>;
};

const getOrderitemProductPrompt = createStep(
  "get-orderitemproduct-prompt-step",
  async (input: StepInput, { container }) => {

    const query = container.resolve("query")
    const productResponse = await query.graph({
      entity: "product",
      fields: ["*", "prompt.*"],
      filters: {
        id: input.product_id,
      },
    })
    const product = productResponse.data[0] as ProductWithPrompt

    // const logger = container.resolve("logger")

    // logger.info(`-------- ProductID: ${product.id}`)
    // logger.info(`-------- Prompt: ${product.prompt?.prompt}`)
    if (product.prompt?.prompt !== undefined) return new StepResponse(product.prompt?.prompt)
    else return new StepResponse("-")
  }
)

export default getOrderitemProductPrompt;
import PromptModule from "../modules/prompts"
import ProductModule from "@medusajs/medusa/product"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
  {
    linkable: ProductModule.linkable.product,
    isList: true,
  },
  {
    linkable: PromptModule.linkable.prompt,
    deleteCascade: true,
  }
)
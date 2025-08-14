import { model } from "@medusajs/framework/utils"

export const OrderitemPrompt = model.define("orderitem_prompt", {
  id: model.id().primaryKey(),
  prompt: model.text(),
})
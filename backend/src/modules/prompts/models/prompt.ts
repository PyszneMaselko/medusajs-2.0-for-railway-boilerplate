import { model } from "@medusajs/framework/utils"

export const Prompt = model.define("prompt", {
  id: model.id().primaryKey(),
  prompt: model.text(),
})
import { model } from "@medusajs/framework/utils"

export const Document = model.define("document", {
  id: model.id().primaryKey(),
  docx_file_id: model.text(),
  docx_file_url: model.text(),
  pdf_file_id: model.text(),
  pdf_file_url: model.text(),
  status: model.enum(["-", "Error", "Ordered", "AI generated", "Uploaded manually", "Confirmed", "Sent"]),
  is_temporary: model.boolean().default(false),
  chat_history: model.json(),
})
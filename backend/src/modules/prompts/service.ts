import { MedusaService } from "@medusajs/framework/utils"
import { Prompt } from "./models/prompt"
import { OrderitemPrompt } from "./models/orderitem-prompt"

class PromptModuleService extends MedusaService({
  Prompt, OrderitemPrompt,
}) {

}

export default PromptModuleService
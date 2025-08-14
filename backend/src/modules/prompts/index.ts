import { Module } from "@medusajs/framework/utils"
import PromptModuleService from "./service"

export const PROMPTS_MODULE = "prompts"

export default Module(PROMPTS_MODULE, {
  service: PromptModuleService,
})
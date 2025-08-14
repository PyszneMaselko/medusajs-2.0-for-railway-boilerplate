import { Module } from "@medusajs/framework/utils"
import DocumentModuleService from "./service"

export const DOCUMENTS_MODULE = "documents"

export default Module(DOCUMENTS_MODULE, {
  service: DocumentModuleService,
})
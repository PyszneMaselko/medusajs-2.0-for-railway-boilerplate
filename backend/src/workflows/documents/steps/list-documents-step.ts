import {
    createStep,
    StepResponse,
  } from "@medusajs/framework/workflows-sdk"
import { DOCUMENTS_MODULE } from "../../../modules/documents"
import DocumentModuleService from "../../../modules/documents/service"
  
export const listDocumentsStep = createStep(
"list-documents-step",
async ({ container }) => {
    const documentModuleService: DocumentModuleService = container.resolve(
        DOCUMENTS_MODULE
    )
  
    const documentsList = await documentModuleService.listDocuments()
  
    return new StepResponse(documentsList)
    }
)
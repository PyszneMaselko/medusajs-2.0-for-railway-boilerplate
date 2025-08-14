import {
    createStep,
    StepResponse,
  } from "@medusajs/framework/workflows-sdk"
  import { DOCUMENTS_MODULE } from "../../../modules/documents"
  import DocumentsModuleService from "../../../modules/documents/service"
  
  enum Status {
    None = "-",
    Error = "Error",
    Ordered = "Ordered",
    AIGenerated = "AI generated",
    UploadedManually = "Uploaded manually",
    Confirmed = "Confirmed",
    Sent = "Sent",
  }
  
  type CreateDocumentStepInput = {
      id: string | undefined
      status: string,
  }
  
  const updateDocumentStatusStep = createStep(
    "update-document-status-step",
    async (input: CreateDocumentStepInput, { container }) => {
      const documentsModuleService: DocumentsModuleService = container.resolve(
          DOCUMENTS_MODULE
      )
  
      const newDocument = await documentsModuleService.updateDocuments({
          id: input.id,
          status: Object.values(Status).includes(input.status as Status) ? input.status as Status : Status.Error,
      })
  
      return new StepResponse(newDocument)
    },
  )
  
  export default updateDocumentStatusStep
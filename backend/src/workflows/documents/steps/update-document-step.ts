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
    docx_file_id: string,
    docx_file_url: string,
    pdf_file_id: string,
    pdf_file_url: string,
    status: string,
}

const updateDocumentStep = createStep(
  "update-document-step",
  async (input: CreateDocumentStepInput, { container }) => {
    const documentsModuleService: DocumentsModuleService = container.resolve(
        DOCUMENTS_MODULE
    )

    const newDocument = await documentsModuleService.updateDocuments({
        id: input.id,
        docx_file_id: input.docx_file_id,
        docx_file_url: input.docx_file_url,
        pdf_file_id: input.pdf_file_id,
        pdf_file_url: input.pdf_file_url,
        status: Object.values(Status).includes(input.status as Status) ? input.status as Status : Status.Error,
    })

    return new StepResponse(newDocument)
  },
)

export default updateDocumentStep
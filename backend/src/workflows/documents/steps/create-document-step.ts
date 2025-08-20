import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { DOCUMENTS_MODULE } from "../../../modules/documents"
import DocumentModuleService from "../../../modules/documents/service"
import { CreateDoucumentInput } from "../../../types/global"

export const createDocumentStep = createStep(
  "create-document-step",
  async (input: CreateDoucumentInput, { container }) => {
    const documentModuleService: DocumentModuleService = container.resolve(
      DOCUMENTS_MODULE
    )

    let document;

    const ALLOWED_STATUSES = [
      "-",
      "Error",
      "Ordered",
      "AI generated",
      "Uploaded manually",
      "Confirmed",
      "Sent"
    ] as const;

    type DocumentStatus = typeof ALLOWED_STATUSES[number];

    const parsedStatus: DocumentStatus =
      ALLOWED_STATUSES.includes(input.status as DocumentStatus)
        ? (input.status as DocumentStatus)
        : "-";

    if (input.first_prompt) {
      document = await documentModuleService.createDocuments({
        docx_file_id: input.docx_file_id,
        docx_file_url: input.docx_file_url,
        pdf_file_id: input.pdf_file_id,
        pdf_file_url: input.pdf_file_url,
        status: parsedStatus,
        is_temporary: input.is_temporary,
        chat_history: { history: [{ role: "user", content: input.first_prompt }] },
      })
    } else {
      document = await documentModuleService.createDocuments({
        docx_file_id: input.docx_file_id,
        docx_file_url: input.docx_file_url,
        pdf_file_id: input.pdf_file_id,
        pdf_file_url: input.pdf_file_url,
        status: parsedStatus,
        is_temporary: input.is_temporary,
        chat_history: { history: [] },
      })
    }

    return new StepResponse(document, document.id)
  }
)
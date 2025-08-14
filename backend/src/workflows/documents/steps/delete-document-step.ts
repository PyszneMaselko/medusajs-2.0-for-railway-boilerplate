import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { DOCUMENTS_MODULE } from "../../../modules/documents"
import DocumentModuleService from "../../../modules/documents/service"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"


export const deleteDocumentStep = createStep(
  "delete-document-step",
  async (id: string | undefined, { container }) => {
    const documentModuleService: DocumentModuleService = container.resolve(
      DOCUMENTS_MODULE
    )

    const logger = container.resolve("logger");

    let document: void | null

    if (id) {
      const fetchedDocument = await documentModuleService.retrieveDocument(id)
      if (fetchedDocument) {
        const result = deleteFilesWorkflow.run({
          input: {
            ids: [fetchedDocument.docx_file_url, fetchedDocument.pdf_file_url]
          }
        })
        // logger.info(`DELETED: ${fetchedDocument.docx_file_url}, ${fetchedDocument.pdf_file_url}`);
      }
      document = await documentModuleService.deleteDocuments(id);
      // logger.info(`-- DELETED DOCUMENT: ${id}`);
    }
    else {
      document = null
      // logger.info(`-- NO DOCUMENT DELETION`);
    }

    return new StepResponse(document)
  }
)
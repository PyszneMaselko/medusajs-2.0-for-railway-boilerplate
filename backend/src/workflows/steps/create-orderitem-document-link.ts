import { createStep } from "@medusajs/framework/workflows-sdk"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { Modules } from "@medusajs/framework/utils"
import { DOCUMENTS_MODULE } from "../../modules/documents"
import DocumentModuleService from "../../modules/documents/service"
import deleteLink from "./delete-orderitem-document-link"

type WorkflowInput = {
  orderItemID: string,
  documentID: string
}

const createDocumentLink = createStep(
  "create-orderitem-document-link",
  async (input: WorkflowInput, { container }) => {

    const link = container.resolve(ContainerRegistrationKeys.LINK)
    const documentModuleService: DocumentModuleService = container.resolve(
      DOCUMENTS_MODULE
    )

    link.create({
      [Modules.ORDER]: {
        order_line_item_id: input.orderItemID,
      },
      [DOCUMENTS_MODULE]: {
        document_id: input.documentID,
      },
    })
  },
  async (input: WorkflowInput, { container }) => {
    const link = container.resolve(ContainerRegistrationKeys.LINK)
    const documentModuleService: DocumentModuleService = container.resolve(
      DOCUMENTS_MODULE
    )

    if (input.documentID) {
      link.dismiss({
        [Modules.ORDER]: {
          order_line_item_id: input.orderItemID,
        },
        [DOCUMENTS_MODULE]: {
          document_id: input.documentID,
        },
      })
    }
  }
)

export default createDocumentLink;
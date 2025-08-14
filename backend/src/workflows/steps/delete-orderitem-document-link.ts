import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"
import generateDocxBinaryString from "./generate-docx-binary-string"
import { Entities } from "../../types/global"
import { FileDTO } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { Modules } from "@medusajs/framework/utils"
import { DOCUMENTS_MODULE } from "../../modules/documents"
import DocumentModuleService from "../../modules/documents/service"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"


type WorkflowInput = {
    orderItemID: string,
    documentID: string | undefined
}

const deleteLink = createStep(
    "delete-orderitem-document-link",
    async (input: WorkflowInput,  { container }) => {

        const link = container.resolve(ContainerRegistrationKeys.LINK)
        const documentModuleService: DocumentModuleService = container.resolve(
          DOCUMENTS_MODULE
        )

        if(input.documentID){
        link.dismiss({
          [Modules.ORDER]: {
              order_line_item_id: input.orderItemID,
            },
            [DOCUMENTS_MODULE]: {
              document_id: input.documentID,
            },
          })
        }
        else {
        }
    }
)

export default deleteLink;
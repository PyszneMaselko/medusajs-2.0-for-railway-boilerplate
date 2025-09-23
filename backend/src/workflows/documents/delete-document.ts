import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import { deleteDocumentStep } from "./steps/delete-document-step"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document } from "../../modules/documents/models/document" // relative path to the mode

export type WorkflowInput = {
    id: string,
}

const deleteTempDocumentWorkflow = createWorkflow(
    "delete-temp-document",
    (input: WorkflowInput) => {

        const deleteDocResult: InferTypeOf<typeof Document> | null = deleteDocumentStep(input.id)

        const fileDeleteResult = when(
            deleteDocResult,
            (deleteDocResult) => {
                return deleteDocResult !== null
            }
        ).then(() => {
            const fileDeleteResult = deleteFilesWorkflow
                .runAsStep({
                    input: {
                        ids: [deleteDocResult.docx_file_id, deleteDocResult.pdf_file_id]
                    }
                })
            return fileDeleteResult
        })


        return new WorkflowResponse({
            message: fileDeleteResult,
        })
    }
)

export default deleteTempDocumentWorkflow
import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import { deleteDocumentStep } from "./steps/delete-document-step"

export type WorkflowInput = {
    id: string,
}

const deleteTempDocumentWorkflow = createWorkflow(
    {
        name: "delete-document",
    },
    (input: WorkflowInput) => {

        const result = deleteDocumentStep(input.id)

        return new WorkflowResponse({
            message: result,
        })
    }
)

export default deleteTempDocumentWorkflow
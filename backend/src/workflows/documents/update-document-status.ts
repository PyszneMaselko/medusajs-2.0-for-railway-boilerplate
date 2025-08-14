import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import { OrderWithDocument } from "../../types/global"
import {
    useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import updateDocumentStatusStep from "./steps/update-document-status-step"

export type WorkflowInput = {
    documentID: string,
    status: string,
}


const updateDocumentStatus = createWorkflow(
    {
        name: "update-document-status",
        // retentionTime: 99999,
        // store: true,
    },
    (input: WorkflowInput) => {


        const updatedDoc = updateDocumentStatusStep({
            id: input.documentID,
            status: input.status,
        })

        return new WorkflowResponse({
            message: updatedDoc,
        })
    }
)

export default updateDocumentStatus
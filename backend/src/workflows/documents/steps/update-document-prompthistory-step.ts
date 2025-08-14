import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { DOCUMENTS_MODULE } from "../../../modules/documents"
import DocumentsModuleService from "../../../modules/documents/service"
import { Entities } from "../../../types/global"

type CreateDocumentStepInput = {
    id: string
    prompt?: string
    response?: Entities
}

const updateDocumentChatHistoryStep = createStep(
    "update-document-chat-history-step",
    async (input: CreateDocumentStepInput, { container }) => {
        const documentsModuleService: DocumentsModuleService = container.resolve(
            DOCUMENTS_MODULE
        )

        const history = (await documentsModuleService.retrieveDocument(input.id)).chat_history.history as Record<string, unknown>[]

        if (input.prompt) {
            history.push({ role: "user", content: input.prompt });
        }
        if (input.response) {
            history.push({ role: "assistant", content: input.response });
        }

        const newDocument = await documentsModuleService.updateDocuments({
            id: input.id,
            chat_history: { history: history }
    })

        return new StepResponse(newDocument)
    },
)

export default updateDocumentChatHistoryStep
import linkOrderitemPrompt from "./steps/link-orderitem-prompt-step"
import getOrderitemProductPrompt from "./steps/get-orderitemproduct-prompt"
import createOrderitemPromptStep from "./steps/create-orderitem-prompt"
import {
    createWorkflow,
    WorkflowResponse,
    transform,
} from "@medusajs/framework/workflows-sdk"

type LinkFetchedOrderitemPromptWorkflowInput = {
    orderitem_id: string,
    product_id: string | undefined,
    customAttributes: Record<string, string | undefined>,
}

export const linkfetchedOrderitemPromptWorkflow = createWorkflow(
    "link-fetched-orderitem-prompt",
    (input: LinkFetchedOrderitemPromptWorkflowInput) => {

        const productPrompt = getOrderitemProductPrompt({
            product_id: input.product_id,
        })

        const combinedPrompt = transform(
            { productPrompt, input },
            (data) =>
                `${data.productPrompt as string} ${Object.entries(data.input.customAttributes ?? {})
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(", ")}`
        )


        const orderitemPrompt = createOrderitemPromptStep({
            prompt: combinedPrompt,
        })
        linkOrderitemPrompt({
            orderitem_id: input.orderitem_id,
            orderitem_prompt_id: orderitemPrompt.id,
        })

        return new WorkflowResponse(orderitemPrompt)
    }
)
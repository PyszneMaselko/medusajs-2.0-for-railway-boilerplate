import {
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  useQueryGraphStep,
  useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import { sendDigitalOrderNotificationStep } from "./steps/send-digital-order-notification"
import { OrderDTO } from "@medusajs/framework/types"
import { OrderWithDocument } from "../../types/global"

type FulfillDigitalOrderWorkflowInput = {
  id: string
}

export const fulfillDigitalOrderWorkflow = createWorkflow(
  "fulfill-digital-order",
  ({ id }: FulfillDigitalOrderWorkflowInput) => {
    const queryResult = useRemoteQueryStep({
      entry_point: "order",
      fields: [
        "*",
        "items.*",
        "items.document.*",
      ],
      variables: {
        filters: {
          id: id
        }
      },
      throw_if_key_not_found: true
    }) as OrderDTO[]
    const orderLineItems: OrderWithDocument[] = queryResult[0]?.items as OrderWithDocument[]

    const notification = sendDigitalOrderNotificationStep({
      digital_product_order: orderLineItems,
      email: queryResult[0].email as string,
    })

    return new WorkflowResponse(
      // orderLineItems
      notification
    )
  }
)
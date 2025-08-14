import {
  createWorkflow,
  WorkflowResponse,
} from "@medusajs/framework/workflows-sdk"
import {
  useQueryGraphStep,
  useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import { sendDigitalOrderNotificationStep } from "./steps/send-digital-order-notification"
import { FulfillmentDTO, OrderDTO, FulfillmentItemDTO } from "@medusajs/framework/types"
import { OrderWithDocument } from "../../types/global"
import { container } from "@medusajs/framework"
import handleFulfillmentStep from "./steps/handle-fulfillment-step"
import { markFulfillmentAsDeliveredWorkflow } from "@medusajs/medusa/core-flows"

type HandleDigitalFulfillmentWorkflowInput = {
    fetchedFulfillment: FulfillmentDTO,
    fetchedOrder: OrderDTO,
}

export const handleFulfillmentWorkflow = createWorkflow(
  "handle-fulfillment-workflow",
  ({ fetchedFulfillment, fetchedOrder }: HandleDigitalFulfillmentWorkflowInput) => {

    // const notification = sendDigitalOrderNotificationStep({
    //     digital_product_order: fetchedFulfillment.items[0].id,
    //     email: fetchedOrder.email as string,
    //   })

    const result = handleFulfillmentStep({
        fetchedOrder: fetchedOrder,
        fetchedFulfillment: fetchedFulfillment,
    })

    const markDelivered = markFulfillmentAsDeliveredWorkflow.runAsStep({
        input: {
          id: fetchedFulfillment.id,
        }
      })

    // const logger = container.resolve("logger")

    // const fulfillmentItems: FulfillmentItemDTO[] = fetchedFulfillment.items

    // fulfillmentItems.forEach((item)=>{logger.info(`Fulfillment order_item_id: ${item.line_item_id}`);})
        // logger.info(`Fulfillment ID: ${fetchedFulfillment.items}`);
        // logger.info(`Order ID: ${fetchedOrder.id}`);
    
    // const queryResult = useRemoteQueryStep({
    //   entry_point: "order",
    //   fields: [
    //     "*",
    //     "items.*",
    //     "items.document.*",
    //   ],
    //   variables: {
    //     filters: {
    //       id: id
    //     }
    //   },
    //   throw_if_key_not_found: true
    // }) as OrderDTO[]
    // const orderLineItems: OrderWithDocument[] = queryResult[0]?.items as OrderWithDocument[]

    // const notification = sendDigitalOrderNotificationStep({
    //   digital_product_order: orderLineItems,
    //   email: queryResult[0].email as string,
    // })

    return new WorkflowResponse(
      // orderLineItems
      result
    )
  }
)
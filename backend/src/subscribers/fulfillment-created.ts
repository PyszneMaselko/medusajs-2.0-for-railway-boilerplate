import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework"
import { OrderLineItemDTO } from "@medusajs/framework/types"
import { OrderWithDocument } from "../types/global"
import createDOCXWorkflow from "../workflows/create-docx"
import { handleFulfillmentWorkflow } from "../workflows/fulfill-digital-order/handle-fulfillment"

export default async function fulfillmentCreatedHandler({
    event: { data },
    container,
}: SubscriberArgs<{ order_id: string, fulfillment_id: string }>) {
    const logger = container.resolve("logger")

    const orderDetails = await container.resolve("order").retrieveOrder(
        data.order_id,
        {
            relations:
                ["items.*", "*", "items.document.*", "items.orderitem_prompt.*"]
        });

    const fulfillment = await container.resolve("fulfillment").retrieveFulfillment(
        data.fulfillment_id,
        {
            relations: ["shipping_option"],
        })
    //   const items = orderDetails.items ?? [];

    logger.info(`Fulfillment ID: ${data.fulfillment_id}`);
    logger.info(`Order ID: ${data.order_id}`);

    const { result } = await handleFulfillmentWorkflow(container)
        .run({
            input: {
                fetchedFulfillment: fulfillment,
                fetchedOrder: orderDetails,
            }
        })
    logger.info(`Subscriber result: ${result}`);
    //   if(items !== undefined){
    //     for (const item of items) {
    //       const { result } = await createDOCXWorkflow(container)
    //       .run({
    //         input: {
    //           customAttributes: item.metadata as Record<string, string | undefined>,
    //           orderItemID: item.id,
    //           orderWithDocument: item,
    //         },
    //         },
    //       )
    //       console.log(result);
    //     }
    //   } else logger.info("ERROR IN SUBSCRIBER");
}

export const config: SubscriberConfig = {
    event: `order.fulfillment_created`,
}
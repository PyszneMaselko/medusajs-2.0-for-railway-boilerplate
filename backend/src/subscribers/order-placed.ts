import { SubscriberArgs, type SubscriberConfig } from "@medusajs/framework"
import createDOCXWorkflow from "../workflows/create-docx"
import { sendOnOrdedReceivedNotificationsWorkflow } from "../workflows/notifications/send-order-received-notifications"
import { Modules } from "@medusajs/framework/utils"
import { loadEnv } from '@medusajs/framework/utils'

loadEnv(process.env.cd || 'development', process.cwd())

export default async function orderPlacedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const logger = container.resolve("logger")

  const orderDetails = await container.resolve("order").retrieveOrder(data.id, { relations: ["items", "billing_address", "summary"] });
  const items = orderDetails.items ?? [];

  // logger.info(`order ID: ${orderDetails.id}`);
  // logger.info(`Items count: ${items.length}`);

  // TODO: SEND MAIL TO ADMIN
  const notificationModuleService = container.resolve(
    Modules.NOTIFICATION
  )

  // const customerModuleService = container.resolve(Modules.CUSTOMER)
  // if (orderDetails.email && orderDetails.customer_id) {
  //   const customer = await customerModuleService.retrieveCustomer(orderDetails.customer_id)

  //   await notificationModuleService.createNotifications({
  //     to: process.env.SENDGRID_FROM as string,
  //     channel: "email",
  //     template: "d-1ee536749665417a9b4d5e257a1ca067",
  //     data: {
  //       first_name: orderDetails.billing_address?.first_name as string,
  //       surname: orderDetails.billing_address?.last_name,
  //       email: orderDetails.email,
  //       order_items: items.map((item) => ({
  //         title: item.subtitle || item.subtitle || "Produkt",
  //         quantity: item.quantity,
  //         price: item.unit_price.toFixed(2),
  //       })),
  //       total_price: Number(orderDetails.summary?.original_order_total).toFixed(2),
  //       billing_address_line1: orderDetails.billing_address?.address_1,
  //       billing_address_line2: orderDetails.billing_address?.address_2,
  //       billing_address_city: orderDetails.billing_address?.city,
  //       billing_address_postalcode: orderDetails.billing_address?.postal_code,
  //       billing_address_countrycode: orderDetails.billing_address?.country_code,
  //     }
  //   })

  //   const dash_notification = await notificationModuleService.createNotifications({
  //     to: "",
  //     template: "admin-ui",
  //     channel: "feed",
  //     data: {
  //       title: "Order received!",
  //       description: `New order for:  ${Number(orderDetails.summary?.original_order_total).toFixed(2)} PLN`,
  //     },
  //   })
  // }

  const result = sendOnOrdedReceivedNotificationsWorkflow(container).run({
    input: { orderID: data.id }
  })

  if (items !== undefined) {
    for (const item of items) {
      const { result } = await createDOCXWorkflow(container)
        .run({
          input: {
            customAttributes: item.metadata as Record<string, string | undefined>,
            orderItemID: item.id,
            orderWithDocument: item,
          },
        },
        )
      console.log(result);
    }
  } else logger.info("ERROR IN SUBSCRIBER");
}

export const config: SubscriberConfig = {
  event: `order.placed`,
}
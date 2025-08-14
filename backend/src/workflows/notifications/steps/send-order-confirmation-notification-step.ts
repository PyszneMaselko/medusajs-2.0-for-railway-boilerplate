import {
    createStep,
    StepResponse,
} from "@medusajs/framework/workflows-sdk"
import {
    INotificationModuleService,
} from "@medusajs/framework/types"
import { ModuleRegistrationName } from "@medusajs/framework/utils"
import { Document } from "../../../modules/documents/models/document"
import { InferTypeOf, Attachment } from "@medusajs/framework/types"
import { loadEnv } from '@medusajs/framework/utils'
import { OrderLineItem } from "../../../../.medusa/types/query-entry-points"

loadEnv(process.env.cd || 'development', process.cwd())

type SendDigitalOrderNotificationStepInput = {
    orderID: string
}

export const sendOrderConfirmationNotificationStep = createStep(
    "send-order-confirmation-notification-step",
    async ({ orderID }: SendDigitalOrderNotificationStepInput,
        { container }) => {
        const orderDetails = await container.resolve("order").retrieveOrder(orderID, { relations: ["items", "billing_address", "summary"] });
        const items = orderDetails.items ?? [];

        // logger.info(`order ID: ${orderDetails.id}`);
        // logger.info(`Items count: ${items.length}`);

        // TODO: SEND MAIL TO ADMIN
        const notificationModuleService: INotificationModuleService = container
            .resolve(ModuleRegistrationName.NOTIFICATION)

        const customerModuleService = container.resolve(ModuleRegistrationName.CUSTOMER)
        if (orderDetails.email && orderDetails.customer_id) {
            const customer = await customerModuleService.retrieveCustomer(orderDetails.customer_id)

            const notification = await notificationModuleService.createNotifications({
                to: orderDetails.email,
                channel: "email",
                template: "d-84f6eeaa181c49d3b38a127d98de1696",
                data: {
                    first_name: orderDetails.billing_address?.first_name as string,
                    surname: orderDetails.billing_address?.last_name,
                    email: orderDetails.email,
                    order_items: items.map((item) => ({
                        title: item.subtitle || item.subtitle || "Dokument",
                        quantity: item.quantity,
                        price: item.unit_price.toFixed(2),
                    })),
                    total_price: Number(orderDetails.summary?.original_order_total).toFixed(2),
                    billing_address_line1: orderDetails.billing_address?.address_1,
                    billing_address_line2: orderDetails.billing_address?.address_2,
                    billing_address_city: orderDetails.billing_address?.city,
                    billing_address_postalcode: orderDetails.billing_address?.postal_code,
                    billing_address_countrycode: orderDetails.billing_address?.country_code,
                }
            })

            console.log("SENT MAIL")

            return new StepResponse(notification)

        }
    }
)
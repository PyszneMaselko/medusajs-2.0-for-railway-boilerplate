import DocumentsModule from "../modules/prompts"
import OrderModule from "@medusajs/medusa/order"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
    OrderModule.linkable.orderLineItem,
    {
        linkable: DocumentsModule.linkable.orderitemPrompt,
        deleteCascade: true,
    }
)
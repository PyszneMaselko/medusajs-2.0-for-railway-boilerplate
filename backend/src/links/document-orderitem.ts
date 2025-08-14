import DocumentsModule from "../modules/documents"
import OrderModule from "@medusajs/medusa/order"
import { defineLink } from "@medusajs/framework/utils"

export default defineLink(
    OrderModule.linkable.orderLineItem,
    {
    linkable: DocumentsModule.linkable.document,
    deleteCascade: true,
    }
)
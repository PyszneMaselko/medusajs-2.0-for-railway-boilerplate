import {
    createStep,
    StepResponse,
  } from "@medusajs/framework/workflows-sdk"
  import { 
    INotificationModuleService,
    IFileModuleService,
  } from "@medusajs/framework/types"
  import { ModuleRegistrationName } from "@medusajs/framework/utils"
  import { OrderWithDocument } from "../../../types/global"
  import { OrderDTO } from "@medusajs/framework/types"
  
  
  type SendDigitalOrderNotificationStepInput = {
    digital_product_order: OrderWithDocument[], //OrderWithDocument
    email: string
  }
  
  export const sendDigitalOrderNotificationStep = createStep(
    "send-digital-order-notification",
    async ({ 
      digital_product_order: digitalProductOrder, email,
    }: SendDigitalOrderNotificationStepInput, 
    { container }) => {
      const notificationModuleService: INotificationModuleService = container
      .resolve(ModuleRegistrationName.NOTIFICATION)
      const fileModuleService: IFileModuleService = container.resolve(
        ModuleRegistrationName.FILE
      )

    // TODO assemble notification SKIPPED
    // TODO send notification

    const notification = await notificationModuleService.createNotifications({
        to: email,
        template: "digital-order-template",
        channel: "email",
        data: {
          products: digitalProductOrder[0].document?.pdf_file_url,
        },
      })
      
      return new StepResponse(notification)

    }
  )
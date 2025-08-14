import type {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import { handleFulfillmentWorkflow } from "../../../../workflows/notifications/send-document-notification"

  
  export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
  ) {
    const { result } = await handleFulfillmentWorkflow(req.scope)
      .run({
        input: {
            id: req.params.id,
        }
      })
  
    res.send(result)
  }
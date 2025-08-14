import type {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import { getOrdersListWorkflow } from "@medusajs/medusa/core-flows"

  
  export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
  ) {
    const { result } = await getOrdersListWorkflow(req.scope)
      .run({
        input: {
          fields: ["id", "status", "items", "items.document.*", "items.product.*",
            "fulfillments.*", "fulfillments.items.*"],
        }
      })
  
    res.send(result)
  }
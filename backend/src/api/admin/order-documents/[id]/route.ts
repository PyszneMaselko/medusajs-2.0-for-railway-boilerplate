// other imports...
import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  
  export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
  ) => {
    const query = req.scope.resolve("query")
    
    const { data: order_item } = await query.graph({
      entity: "order_line_item",
      fields: ["*", "document.*", "orderitem_prompt.*"],
      filters: {
        id: req.params.id
      }

    })
  
    res.json( order_item )
  }
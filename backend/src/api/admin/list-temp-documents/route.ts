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
    entity: "document",
    fields: ["*"],
    filters: {
      is_temporary: true,
    },
    pagination: {
      order: {
        created_at: "DESC"
      }
    }
  })

  res.json( order_item )
}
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
    
    const { data: document } = await query.graph({
      entity: "document",
      fields: ["*"],
      filters: {
        id: req.params.id
      }

    })
  
    res.json( document )
  }
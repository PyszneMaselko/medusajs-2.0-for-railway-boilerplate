import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  
  export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
  ) => {
    const query = req.scope.resolve("query")
    
    const { data: prompts } = await query.graph({
      entity: "prompt",
      fields: ["*", "products.*"],
      filters: {
        id: req.params.id
      },
    })
  
    res.json(
      prompts
    )
  }
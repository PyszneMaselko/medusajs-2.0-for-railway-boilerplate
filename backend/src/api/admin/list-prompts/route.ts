import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  
  export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
  ) => {
    const query = req.scope.resolve("query")
    
    const { 
      data: prompts, 
      metadata: { count, take, skip } = {},
    } = await query.graph({
      entity: "prompt",
      ...req.queryConfig,
    })
  
    res.json({ 
      prompts,
      count,
      limit: take,
      offset: skip,
    })
  }
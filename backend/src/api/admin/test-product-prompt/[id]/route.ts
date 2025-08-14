import { AdminProduct } from "@medusajs/framework/types"
import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  
  export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
  ) => {
    const query = req.scope.resolve("query")
    
    const { data: prompt } = await query.graph({
      entity: "product",
      fields: ["*", "prompt.*"],
      filters: {
        id: req.params.id
      }

    })

    type AdminProductPrompt = AdminProduct & {
      prompt?: {
        id: string
        prompt: string
      }
    }
  
    res.json( prompt )
  }
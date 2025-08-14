import createPdfFromDocx from "../../../../workflows/documents/create-pdf-from-docx"
import {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  
  export const GET = async (
    req: MedusaRequest,
    res: MedusaResponse
  ) => {
    // const query = req.scope.resolve("query")
    
    // const { data: document } = await query.graph({
    //   entity: "document",
    //   fields: ["*"],
    //   filters: {
    //     id: req.params.id
    //   }

    // })
    const { result } = await createPdfFromDocx(req.scope)
    .run({
      input: {
        fileKey: req.params.filename,
      },
    })

  res.send(result)
  }
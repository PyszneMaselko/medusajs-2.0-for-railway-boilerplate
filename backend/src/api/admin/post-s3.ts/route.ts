import type {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import createPDFWorkflow from "../../../workflows/create-docx"

  export async function GET(
    req: MedusaRequest,
    res: MedusaResponse
  ) {

    const { result } = await createPDFWorkflow(req.scope)
    .run()

    res.send(result)
  }
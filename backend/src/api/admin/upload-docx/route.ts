import type {
    MedusaRequest,
    MedusaResponse,
  } from "@medusajs/framework/http"
  import updateDocument from "../../../workflows/documents/update-document"
  import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

  type UploadDocxdReq = {
    docxFileContentBinary: string,
    orderItemID: string,
  }
  
  export const POST = async (
    req: MedusaRequest<UploadDocxdReq>,
    res: MedusaResponse
  ) => {
    const logger = req.scope.resolve(ContainerRegistrationKeys.LOGGER)
    // logger.info(req.body.docxFileContentBinary)
    // logger.info(req.body.orderItemID)
    const result = updateDocument(req.scope)
    .run({
      input: {
        docxFileContentBinary: req.body.docxFileContentBinary,
        orderItemID: req.body.orderItemID,
      }
    })

    res.json({
      result,
    })
  }
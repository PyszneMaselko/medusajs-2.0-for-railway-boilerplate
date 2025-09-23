import { createWorkflow, WorkflowResponse, when } from "@medusajs/framework/workflows-sdk"
import sendToS3Workflow from "../sendtos3"
import createDocumentLink from "../steps/create-orderitem-document-link"
import createPdfFromDocx from "./create-pdf-from-docx"
import { OrderWithDocument } from "../../types/global"
import { deleteFilesWorkflow } from "@medusajs/medusa/core-flows"
import {
  useRemoteQueryStep,
} from "@medusajs/medusa/core-flows"
import updateDocumentStep from "./steps/update-document-step"
import { createDocumentStep } from "./steps/create-document-step"

export type WorkflowInput = {
  docxFileContentBinary: string,
  orderItemID: string,
}


const updateDocument = createWorkflow(
  {
    name: "update-document",
    // retentionTime: 99999,
    // store: true,
  },
  (input: WorkflowInput) => {

    const fetchedOrderItem = useRemoteQueryStep({
      entry_point: "order_line_item",
      fields: ["*", "document.*"],
      variables: {
        filters: {
          id: input.orderItemID,
        }
      },
      list: false,
    }) as OrderWithDocument

    const docxResultFileArr = sendToS3Workflow
      .runAsStep({
        input: {
          contentBinary: input.docxFileContentBinary,
          fileName: "file.docx",
          mimeTypeString: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        }
      })

    const pdfResultFileArr = createPdfFromDocx.runAsStep({
      input: {
        fileKey: docxResultFileArr.fileDataArray[0].id,
      },
    })

    //TODO Delete Files
    // logger.info(`docx_file_id: ${fetchedOrderItem.document?.docx_file_id}`)
    // logger.info(`pdf_file_id: ${fetchedOrderItem.document?.pdf_file_id}`)

    const deleteResult = when(
      input,
      () => {
        return fetchedOrderItem.document !== undefined
      }
    ).then(() => {
      const deleteFilesResult = deleteFilesWorkflow.runAsStep({
        input: {
          ids: [fetchedOrderItem.document?.docx_file_id || "",
          fetchedOrderItem.document?.pdf_file_id || ""
          ]
        }
      })
      return deleteFilesResult
    })

    const resultUpdate = when( 
      fetchedOrderItem,
      (fetchedOrderItem) => {
        return fetchedOrderItem.document != undefined
      }
    ).then(() => {
      const updatedDoc = updateDocumentStep({
        id: fetchedOrderItem.document?.id || undefined,
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "Uploaded manually",
      })
      return updatedDoc
    })

    const resultCreate = when(
      fetchedOrderItem,
      (fetchedOrderItem) => {
        return fetchedOrderItem.document == undefined
      }
    ).then(() => {
      const stepResult = createDocumentStep({
        docx_file_id: docxResultFileArr.fileDataArray[0].id,
        docx_file_url: docxResultFileArr.fileDataArray[0].url,
        pdf_file_id: pdfResultFileArr.fileDataArray[0].id,
        pdf_file_url: pdfResultFileArr.fileDataArray[0].url,
        status: "Uploaded manually",
        is_temporary: false,
      })

      const createdLink = createDocumentLink({
        orderItemID: input.orderItemID,
        documentID: stepResult.id
      })

      return stepResult
    })


    return new WorkflowResponse({
      message: resultUpdate ? resultUpdate : resultCreate,
    })

  })

// const createdLink = createDocumentLink({
//   orderItemID: input.orderItemID,
//   documentID: updatedDoc.id,
// })

export default updateDocument
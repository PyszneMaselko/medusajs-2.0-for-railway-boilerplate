import { z } from "zod";
import { OrderLineItemDTO } from "@medusajs/framework/types"
import { InferTypeOf } from "@medusajs/framework/types"
import { Document } from "../modules/documents/models/document"
import { OrderitemPrompt } from "../modules/prompts/models/orderitem-prompt"
import { StringMappingType } from "typescript";

export const EntitiesSchema = z.object({
    title: z.string(),
    date_line: z.string(),
    parties_paragraph: z.string(),
    clauses: z.array(
      z.object({
        signature: z.string(),
        paragraph_content: z.string()
      })
    ),
    signatures: z.array(
      z.object({
        name: z.string(),
        date: z.string()
      })
    )
  });

export type Entities = z.infer<typeof EntitiesSchema>;

export type WorkflowInput = {
  customAttributes: Record<string, string | undefined>,
  orderItemID: string,
  orderWithDocument: OrderWithDocument,
}

export type CreateDoucumentInput = {
  docx_file_id: string,
  docx_file_url: string,
  pdf_file_id: string,
  pdf_file_url: string,
  status: string,
  is_temporary: boolean,
  first_prompt?: string,
}

export type OrderWithDocument = OrderLineItemDTO & {
  document?: InferTypeOf<typeof Document>,
  orderitem_prompt?: InferTypeOf<typeof OrderitemPrompt>,
};
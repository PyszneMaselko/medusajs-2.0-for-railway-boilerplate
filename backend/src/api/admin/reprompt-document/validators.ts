import { z } from "zod"

export const DocumentZodType = z.object({
  id: z.string(),
  docx_file_id: z.string(),
  docx_file_url: z.string(),
  pdf_file_id: z.string(),
  pdf_file_url: z.string(),
  status: z.enum([
    "-",
    "Error",
    "Ordered",
    "AI generated",
    "Uploaded manually",
    "Confirmed",
    "Sent",
  ]),
  is_temporary: z.boolean().default(false),
  chat_history: z.any().optional(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
  deleted_at: z.coerce.date().nullable(),
})

// Jeżeli wysyłasz tylko część pól dokumentu w request, użyj partial()
export const PutAdminRepromptOrderitemDocument = z.object({
  orderItemID: z.string().optional(),
  document: DocumentZodType.partial().optional(),
  orderitemPrompt: z.string(),
})
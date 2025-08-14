import {
  defineMiddlewares,
  validateAndTransformBody,
  validateAndTransformQuery,
} from "@medusajs/framework/http"
import { createFindParams } from "@medusajs/medusa/api/utils/validators"
import { PostAdminCreatePrompt } from "./admin/create-prompt/validators"
import { PutAdminUpdatePrompt } from "./admin/update-prompt/validators"
import { PutAdminUpdateOrderitemPrompt } from "./admin/update-orderitem-prompt/validators"
import { PutAdminRepromptOrderitemDocument } from "./admin/reprompt-document/validators"
import { PostAdminUpdateDocumentStatus } from "./admin/document/confirm/validators"
import { PostAdminSendDocumentNotification } from "./admin/send-document/validators"
import { PostAdminCreateTempDocument } from "./admin/create-temp-document/validators"
import { DeleteAdminDeleteTempDocument } from "./admin/delete-temp-document/validators"
import { PostAdminRecoverOrderitemPrompt } from "./admin/recover-orderitem-prompt/validators"
import { z } from "zod"

export const GetPromptsSchema = createFindParams()

export default defineMiddlewares({
  routes: [
    {
      matcher: "/admin/create-prompt",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminCreatePrompt),
      ],
    },
    {
      matcher: "/admin/update-orderitem-prompt",
      method: "PUT",
      middlewares: [
        validateAndTransformBody(PutAdminUpdateOrderitemPrompt),
      ],
    },
    {
      matcher: "/admin/recover-orderitem-prompt",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminRecoverOrderitemPrompt),
      ],
    },
    {
      matcher: "/admin/update-prompt",
      method: "PUT",
      middlewares: [
        validateAndTransformBody(PutAdminUpdatePrompt),
      ],
    },
    {
      matcher: "/admin/products",
      method: ["POST"],
      additionalDataValidator: {
        prompt_id: z.string().optional(),
      },
    },
    {
      matcher: "/admin/list-prompts",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(
          GetPromptsSchema,
          {
            defaults: [
              "id",
              "prompt",
              "products.*",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/list-temp-documents",
      method: "GET",
      middlewares: [
        validateAndTransformQuery(
          GetPromptsSchema,
          {
            defaults: [
              "*",
            ],
            isList: true,
          }
        ),
      ],
    },
    {
      matcher: "/admin/reprompt-document",
      method: "PUT",
      middlewares: [
        validateAndTransformBody(PutAdminRepromptOrderitemDocument),
      ],
    },
    {
      matcher: "/admin/create-temp-document",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminCreateTempDocument),
      ],
    },
    {
      matcher: "/admin/delete-temp-document",
      method: "DELETE",
      middlewares: [
        validateAndTransformBody(DeleteAdminDeleteTempDocument),
      ],
    },
    {
      matcher: "/admin/document/confirm",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminUpdateDocumentStatus),
      ],
    },
    {
      matcher: "/admin/document/sent",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminUpdateDocumentStatus),
      ],
    },
    {
      matcher: "/admin/send-document",
      method: "POST",
      middlewares: [
        validateAndTransformBody(PostAdminSendDocumentNotification),
      ],
    },
  ],
})
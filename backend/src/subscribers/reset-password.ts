import {
  SubscriberArgs,
  type SubscriberConfig,
} from "@medusajs/medusa"
import { Modules } from "@medusajs/framework/utils"
import { loadEnv } from '@medusajs/framework/utils'

loadEnv(process.env.cd || 'development', process.cwd())

export default async function resetPasswordTokenHandler({
  event: { data: {
    entity_id: email,
    token,
    actor_type,
  } },
  container,
}: SubscriberArgs<{ entity_id: string, token: string, actor_type: string }>) {
  const notificationModuleService = container.resolve(
    Modules.NOTIFICATION
  )

  const urlPrefix = actor_type === "customer" ? 
    "https://storefront.com" : 
    process.env.BASE_URL

  const link = `${urlPrefix}/reset-password?token=${token}&email=${email}`

  await notificationModuleService.createNotifications({
    to: email,
    channel: "email",
    template: "d-fb11d72e5227464bbe5a07210e5c92e7",
    data: {
      link: link,
    },
  })
}

export const config: SubscriberConfig = {
  event: "auth.password_reset",
}
import {
  createStep,
  StepResponse,
} from "@medusajs/framework/workflows-sdk"
import { FulfillmentDTO, OrderDTO, FulfillmentItemDTO } from "@medusajs/framework/types"
import { OrderWithDocument } from "../../../types/global";

type StepInput = {
    fetchedFulfillment: FulfillmentDTO,
    fetchedOrder: OrderDTO,
}

const handleFulfillmentStep = createStep(
  "handle-fulfillment-step",
  async (input: StepInput, { container }) => {
    // const orderLineItem: OrderWithDocument = await container.resolve("order").retrieveOrderLineItem(input.fetchedFulfillment.items[0].line_item_id as string, {relations: ["*", "document.*", "orderitem_prompt.*"]});
  },
)

export default handleFulfillmentStep
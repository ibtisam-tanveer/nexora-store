import {
  createWorkflow,
  WorkflowResponse,
  when,
} from '@medusajs/framework/workflows-sdk'
import { useQueryGraphStep } from '@medusajs/medusa/core-flows'
import { sendNotificationsStep } from '@medusajs/medusa/core-flows'

type WorkflowInput = {
  id: string
}

export const sendOrderConfirmationWorkflow = createWorkflow(
  'send-order-confirmation',
  ({ id }: WorkflowInput) => {
    const { data: orders } = useQueryGraphStep({
      entity: 'order',
      fields: [
        'id',
        'display_id',
        'email',
        'currency_code',
        'total',
        'customer.*',
      ],
      filters: { id },
      options: { throwIfKeyNotFound: true },
    })

    when({ orders }, ({ orders }) => !!orders[0]?.email).then(() => {
      sendNotificationsStep([
        {
          to: orders[0].email!,
          channel: 'email',
          template: 'order-placed',
          data: {
            display_id: orders[0].display_id,
            email: orders[0].email,
            total: orders[0].total,
            currency_code: orders[0].currency_code,
          },
        },
      ])
    })

    return new WorkflowResponse(void 0)
  }
)

import {
  AbstractNotificationProviderService,
  MedusaError,
  Modules,
  ModuleProvider,
} from '@medusajs/framework/utils'
import type {
  Logger,
  ProviderSendNotificationDTO,
  ProviderSendNotificationResultsDTO,
} from '@medusajs/framework/types'
import { Resend, type CreateEmailOptions } from 'resend'

type ResendOptions = {
  api_key: string
  from: string
  html_templates?: Record<
    string,
    {
      subject?: string
      content: string
    }
  >
}

enum Templates {
  ORDER_PLACED = 'order-placed',
}

type InjectedDependencies = {
  logger: Logger
}

class ResendNotificationProviderService extends AbstractNotificationProviderService {
  static identifier = 'notification-resend'
  private resendClient: Resend | null = null
  private options: ResendOptions
  private logger: Logger

  constructor({ logger }: InjectedDependencies, options: ResendOptions) {
    super()
    this.options = options
    this.logger = logger
    if (options.api_key && options.api_key !== 're_missing') {
      this.resendClient = new Resend(options.api_key)
    } else {
      this.logger.warn(
        'Resend API key not configured — emails will be logged only.'
      )
    }
  }

  static validateOptions(options: Record<string, unknown>) {
    if (!options.from) {
      throw new MedusaError(
        MedusaError.Types.INVALID_DATA,
        'Option `from` is required in the Resend provider options.'
      )
    }
  }

  getTemplate(template: Templates) {
    if (this.options.html_templates?.[template]) {
      return this.options.html_templates[template].content
    }
    if (template === Templates.ORDER_PLACED) {
      return (data: Record<string, unknown>) => {
        const order = data as {
          display_id?: string | number
          email?: string
          total?: number
          currency_code?: string
        }
        return `
          <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto;">
            <h1>Thank you for your order</h1>
            <p>Hi${order.email ? ` ${order.email}` : ''},</p>
            <p>We received your order <strong>#${order.display_id ?? ''}</strong>.</p>
            <p>Total: <strong>${order.currency_code?.toUpperCase() ?? 'PKR'} ${
              typeof order.total === 'number' ? (order.total / 100).toFixed(2) : ''
            }</strong></p>
            <p>We’ll notify you when it ships.</p>
            <p>— Nexora</p>
          </div>
        `
      }
    }
    return null
  }

  getTemplateSubject(template: Templates) {
    if (this.options.html_templates?.[template]?.subject) {
      return this.options.html_templates[template].subject!
    }
    switch (template) {
      case Templates.ORDER_PLACED:
        return 'Order Confirmation'
      default:
        return 'Notification'
    }
  }

  async send(
    notification: ProviderSendNotificationDTO
  ): Promise<ProviderSendNotificationResultsDTO> {
    const template = this.getTemplate(notification.template as Templates)

    if (!template) {
      this.logger.error(
        `No email template for ${notification.template}. Valid: ${Object.values(Templates)}`
      )
      return {}
    }

    const commonOptions = {
      from: this.options.from,
      to: [notification.to],
      subject: this.getTemplateSubject(notification.template as Templates),
    }

    let emailOptions: CreateEmailOptions
    if (typeof template === 'string') {
      emailOptions = { ...commonOptions, html: template }
    } else {
      const html = template(notification.data as Record<string, unknown>)
      emailOptions = { ...commonOptions, html: String(html) }
    }

    if (!this.resendClient) {
      this.logger.info(
        `[Resend stub] Would send "${emailOptions.subject}" to ${notification.to}`
      )
      return { id: `stub_${Date.now()}` }
    }

    const { data, error } = await this.resendClient.emails.send(emailOptions)

    if (error || !data) {
      this.logger.error('Failed to send email', error ?? 'unknown error')
      return {}
    }

    return { id: data.id }
  }
}

export default ModuleProvider(Modules.NOTIFICATION, {
  services: [ResendNotificationProviderService],
})

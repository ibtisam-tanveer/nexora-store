import { MedusaContainer } from '@medusajs/framework'
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
} from '@medusajs/framework/utils'
import {
  createApiKeysWorkflow,
  createPromotionsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from '@medusajs/medusa/core-flows'
import { seedElectronicsCatalog } from "../utils/seed-electronics-catalog"

function pkr(amount: number) {
  return { amount, currency_code: 'pkr' as const }
}

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const link = container.resolve(ContainerRegistrationKeys.LINK)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  )

  const paymentProviders = ['pp_system_default']
  if (process.env.STRIPE_API_KEY) {
    paymentProviders.push('pp_stripe_stripe')
  }

  logger.info('Seeding Pakistan store data...')

  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: 'Default Sales Channel',
          description: 'Pakistan storefront sales channel',
        },
      ],
    },
  })

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: 'Default Publishable API Key',
          type: 'publishable',
          created_by: '',
        },
      ],
    },
  })

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel.id],
    },
  })

  await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: 'Nexora',
          supported_currencies: [
            {
              currency_code: 'pkr',
              is_default: true,
            },
          ],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  })

  logger.info('Seeding Pakistan region (PKR)...')
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: 'Pakistan',
          currency_code: 'pkr',
          countries: ['pk'],
          payment_providers: paymentProviders,
          automatic_taxes: true,
        },
      ],
    },
  })
  const region = regionResult[0]
  logger.info('Finished seeding region.')

  logger.info('Seeding tax region (18% GST)...')
  await createTaxRegionsWorkflow(container).run({
    input: [
      {
        country_code: 'pk',
        provider_id: 'tp_system',
        default_tax_rate: {
          name: 'Pakistan GST',
          rate: 18,
          code: 'GST',
        },
      },
    ],
  })
  logger.info('Finished seeding tax regions.')

  logger.info('Seeding stock location...')
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: 'Karachi Warehouse',
          address: {
            city: 'Karachi',
            country_code: 'PK',
            address_1: 'Warehouse District',
            province: 'Sindh',
          },
        },
      ],
    },
  })
  const stockLocation = stockLocationResult[0]

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: 'manual_manual',
    },
  })

  logger.info('Seeding fulfillment...')
  const { data: shippingProfileResult } = await query.graph({
    entity: 'shipping_profile',
    fields: ['id'],
  })
  const shippingProfile = shippingProfileResult[0]

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: 'Pakistan delivery',
    type: 'shipping',
    service_zones: [
      {
        name: 'Pakistan',
        geo_zones: [
          {
            country_code: 'pk',
            type: 'country',
          },
        ],
      },
    ],
  })

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  })

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: 'Standard Shipping',
        price_type: 'flat',
        provider_id: 'manual_manual',
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: 'Standard',
          description: '3–5 business days across Pakistan.',
          code: 'standard',
        },
        prices: [
          pkr(25000),
          {
            region_id: region.id,
            amount: 25000,
          },
        ],
        rules: [
          {
            attribute: 'enabled_in_store',
            value: 'true',
            operator: 'eq',
          },
          {
            attribute: 'is_return',
            value: 'false',
            operator: 'eq',
          },
        ],
      },
      {
        name: 'Express Shipping',
        price_type: 'flat',
        provider_id: 'manual_manual',
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: 'Express',
          description: '1–2 business days to major cities.',
          code: 'express',
        },
        prices: [
          pkr(50000),
          {
            region_id: region.id,
            amount: 50000,
          },
        ],
        rules: [
          {
            attribute: 'enabled_in_store',
            value: 'true',
            operator: 'eq',
          },
          {
            attribute: 'is_return',
            value: 'false',
            operator: 'eq',
          },
        ],
      },
    ],
  })
  logger.info('Finished seeding fulfillment.')

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel.id],
    },
  })

  await seedElectronicsCatalog({
    container,
    defaultSalesChannelId: defaultSalesChannel.id,
    shippingProfileId: shippingProfile.id,
    stockLocationId: stockLocation.id,
  })

  logger.info('Creating sample promotion WELCOME10...')
  try {
    await createPromotionsWorkflow(container).run({
      input: {
        promotionsData: [
          {
            code: 'WELCOME10',
            type: 'standard',
            status: 'active',
            is_automatic: false,
            application_method: {
              type: 'percentage',
              target_type: 'items',
              value: 10,
              allocation: 'across',
              currency_code: 'pkr',
            },
          },
        ],
      },
    })
  } catch (e) {
    logger.warn(`Could not create sample promotion: ${(e as Error).message}`)
  }

  logger.info(
    `Pakistan seed complete. Publishable API key: ${publishableApiKey.token}`
  )
}

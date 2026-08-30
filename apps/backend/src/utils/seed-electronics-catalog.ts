import { MedusaContainer } from "@medusajs/framework"
import {
  ContainerRegistrationKeys,
  ProductStatus,
} from "@medusajs/framework/utils"
import {
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
} from "@medusajs/medusa/core-flows"
import {
  CATEGORY_IMAGES,
  ELECTRONICS_CATEGORIES,
  ELECTRONICS_COLLECTIONS,
  ELECTRONICS_PRODUCTS,
  type CatalogProduct,
} from "./electronics-catalog-data"

function pkr(amount: number) {
  return { amount, currency_code: "pkr" as const }
}

function cartesian(
  options: CatalogProduct["options"]
): Record<string, string>[] {
  return options.reduce<Record<string, string>[]>(
    (acc, opt) => {
      if (!acc.length) {
        return opt.values.map((value) => ({ [opt.title]: value }))
      }
      return acc.flatMap((row) =>
        opt.values.map((value) => ({ ...row, [opt.title]: value }))
      )
    },
    []
  )
}

function skuFrom(handle: string, combo: Record<string, string>) {
  const suffix = Object.values(combo)
    .join("-")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toUpperCase()
  return `VM-${handle}-${suffix}`.slice(0, 50)
}

export async function seedElectronicsCatalog({
  container,
  defaultSalesChannelId,
  shippingProfileId,
  stockLocationId,
}: {
  container: MedusaContainer
  defaultSalesChannelId: string
  shippingProfileId: string
  stockLocationId: string
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  logger.info("Seeding electronics categories and collections...")
  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: ELECTRONICS_CATEGORIES.map((c) => ({
        name: c.name,
        handle: c.handle,
        is_active: true,
      })),
    },
  })

  const categoryByHandle = new Map(
    categoryResult.map((c) => [c.handle, c.id] as const)
  )

  const { result: collectionResult } = await createCollectionsWorkflow(
    container
  ).run({
    input: {
      collections: ELECTRONICS_COLLECTIONS.map((c) => ({
        title: c.title,
        handle: c.handle,
      })),
    },
  })

  const collectionByHandle = new Map(
    collectionResult.map((c) => [c.handle, c.id] as const)
  )

  const inventoryItems: {
    inventory_item_id: string
    location_id: string
    stocked_quantity: number
  }[] = []

  const createdProductIds: string[] = []
  const batchSize = 15
  logger.info(`Seeding ${ELECTRONICS_PRODUCTS.length} electronics products...`)

  for (let start = 0; start < ELECTRONICS_PRODUCTS.length; start += batchSize) {
    const batch = ELECTRONICS_PRODUCTS.slice(start, start + batchSize)
    const products = batch.map((item, index) => {
      const images = CATEGORY_IMAGES[item.category] ?? CATEGORY_IMAGES.accessories
      const combos = cartesian(item.options)
      const categoryId = categoryByHandle.get(item.category)
      const collectionId = collectionByHandle.get(item.collection)

      return {
        title: item.title,
        handle: item.handle,
        description: item.description,
        status: ProductStatus.PUBLISHED,
        shipping_profile_id: shippingProfileId,
        category_ids: categoryId ? [categoryId] : [],
        collection_id: collectionId,
        images: images.map((url) => ({ url })),
        thumbnail: images[(start + index) % images.length],
        options: item.options,
        metadata: {
          brand: item.brand,
          warranty: item.warranty,
          ...(item.pta ? { pta: item.pta } : {}),
          ...(item.ram ? { ram: item.ram } : {}),
          ...(item.storage ? { storage: item.storage } : {}),
          ...(item.display ? { display: item.display } : {}),
          ...(item.compareAt ? { compare_at: item.compareAt } : {}),
        },
        variants: combos.map((combo) => ({
          title: Object.values(combo).join(" / "),
          sku: skuFrom(item.handle, combo),
          options: combo,
          prices: [pkr(item.price)],
        })),
        sales_channels: [{ id: defaultSalesChannelId }],
      }
    })

    const { result: created } = await createProductsWorkflow(container).run({
      input: { products },
    })

    createdProductIds.push(...created.map((p) => p.id))

    for (const product of created) {
      for (const variant of product.variants ?? []) {
        const inventoryItemId = (
          variant as { inventory_items?: { inventory_item_id: string }[] }
        ).inventory_items?.[0]?.inventory_item_id
        if (inventoryItemId) {
          inventoryItems.push({
            inventory_item_id: inventoryItemId,
            location_id: stockLocationId,
            stocked_quantity: 40,
          })
        }
      }
    }

    logger.info(
      `Created products ${start + 1}–${Math.min(
        start + batchSize,
        ELECTRONICS_PRODUCTS.length
      )}`
    )
  }

  if (inventoryItems.length === 0 && createdProductIds.length) {
    const { data: variants } = await query.graph({
      entity: "product_variant",
      fields: ["id", "product_id", "inventory_items.inventory_item_id"],
      filters: { product_id: createdProductIds },
    })
    for (const variant of variants) {
      const items = (
        variant as { inventory_items?: { inventory_item_id: string }[] }
      ).inventory_items
      for (const item of items ?? []) {
        if (item.inventory_item_id) {
          inventoryItems.push({
            inventory_item_id: item.inventory_item_id,
            location_id: stockLocationId,
            stocked_quantity: 40,
          })
        }
      }
    }
  }

  if (inventoryItems.length) {
    logger.info(`Seeding ${inventoryItems.length} inventory levels...`)
    for (let i = 0; i < inventoryItems.length; i += 200) {
      await createInventoryLevelsWorkflow(container).run({
        input: {
          inventory_levels: inventoryItems.slice(i, i + 200),
        },
      })
    }
  }
}

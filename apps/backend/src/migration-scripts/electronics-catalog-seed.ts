import { MedusaContainer } from "@medusajs/framework"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import {
  deleteCollectionsWorkflow,
  deleteProductCategoriesWorkflow,
  deleteProductsWorkflow,
  updateStoresWorkflow,
} from "@medusajs/medusa/core-flows"
import { seedElectronicsCatalog } from "../utils/seed-electronics-catalog"

export default async function electronics_catalog_seed({
  container,
}: {
  container: MedusaContainer
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const { data: categories } = await query.graph({
    entity: "product_category",
    fields: ["id", "handle", "name"],
  })

  if (categories.some((c: { handle?: string }) => c.handle === "mobiles")) {
    logger.info("Electronics catalog already present — skipping.")
    return
  }

  logger.info("Replacing clothing catalog with electronics...")

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id"],
  })
  const productIds = products.map((p: { id: string }) => p.id)
  for (let i = 0; i < productIds.length; i += 50) {
    await deleteProductsWorkflow(container).run({
      input: { ids: productIds.slice(i, i + 50) },
    })
    logger.info(
      `Deleted products ${i + 1}–${Math.min(i + 50, productIds.length)}`
    )
  }

  const categoryIds = categories.map((c: { id: string }) => c.id)
  if (categoryIds.length) {
    await deleteProductCategoriesWorkflow(container).run({
      input: categoryIds,
    })
  }

  const { data: collections } = await query.graph({
    entity: "product_collection",
    fields: ["id"],
  })
  const collectionIds = collections.map((c: { id: string }) => c.id)
  if (collectionIds.length) {
    await deleteCollectionsWorkflow(container).run({
      input: { ids: collectionIds },
    })
  }

  const { data: salesChannels } = await query.graph({
    entity: "sales_channel",
    fields: ["id"],
  })
  const { data: shippingProfiles } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  })
  const { data: stockLocations } = await query.graph({
    entity: "stock_location",
    fields: ["id"],
  })
  const { data: stores } = await query.graph({
    entity: "store",
    fields: ["id", "name"],
  })

  const salesChannelId = salesChannels[0]?.id
  const shippingProfileId = shippingProfiles[0]?.id
  const stockLocationId = stockLocations[0]?.id

  if (!salesChannelId || !shippingProfileId || !stockLocationId) {
    throw new Error(
      "Missing sales channel, shipping profile, or stock location — cannot seed electronics catalog."
    )
  }

  await seedElectronicsCatalog({
    container,
    defaultSalesChannelId: salesChannelId,
    shippingProfileId,
    stockLocationId,
  })

  if (stores[0]?.id) {
    await updateStoresWorkflow(container).run({
      input: {
        selector: { id: stores[0].id },
        update: { name: "Nexora" },
      },
    })
  }

  logger.info("Electronics catalog seed complete.")
}

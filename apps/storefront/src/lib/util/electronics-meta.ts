export type ElectronicsMeta = {
  warranty?: string
  pta?: string
  ram?: string
  storage?: string
  display?: string
  brand?: string
  compare_at?: number
}

export const getElectronicsMeta = (
  metadata?: Record<string, unknown> | null
): ElectronicsMeta => {
  if (!metadata) {
    return {}
  }

  const compareAt = metadata.compare_at
  return {
    warranty: typeof metadata.warranty === "string" ? metadata.warranty : undefined,
    pta: typeof metadata.pta === "string" ? metadata.pta : undefined,
    ram: typeof metadata.ram === "string" ? metadata.ram : undefined,
    storage: typeof metadata.storage === "string" ? metadata.storage : undefined,
    display: typeof metadata.display === "string" ? metadata.display : undefined,
    brand: typeof metadata.brand === "string" ? metadata.brand : undefined,
    compare_at:
      typeof compareAt === "number"
        ? compareAt
        : typeof compareAt === "string" && compareAt
          ? Number(compareAt)
          : undefined,
  }
}

export const hasOfficialWarranty = (meta: ElectronicsMeta) =>
  Boolean(meta.warranty && meta.warranty !== "-")

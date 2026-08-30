"use client"

import { HttpTypes } from "@medusajs/types"
import { clx } from "@modules/common/components/ui"
import Image from "next/image"
import { useState } from "react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const usable = images.filter((image) => !!image.url)
  const [index, setIndex] = useState(0)
  const active = usable[index] ?? usable[0]

  if (!active?.url) {
    return (
      <div className="rounded-2xl bg-white shadow-sm aspect-square w-full bg-grey-5" />
    )
  }

  return (
    <div className="flex flex-col-reverse small:flex-row items-start gap-3">
      {usable.length > 1 && (
        <div className="flex small:flex-col gap-2 overflow-x-auto no-scrollbar small:overflow-visible w-full small:w-auto">
          {usable.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1}`}
              aria-current={i === index}
              className={clx(
                "relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-grey-5 border transition-colors",
                i === index
                  ? "border-brand-800 ring-1 ring-brand-800"
                  : "border-grey-20 hover:border-brand-800"
              )}
            >
              {!!image.url && (
                <Image
                  src={image.url}
                  alt={`Thumbnail ${i + 1}`}
                  fill
                  sizes="64px"
                  style={{ objectFit: "cover" }}
                />
              )}
            </button>
          ))}
        </div>
      )}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white shadow-sm">
        <Image
          src={active.url}
          alt={`Product image ${index + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          style={{ objectFit: "contain" }}
          className="p-4"
        />
      </div>
    </div>
  )
}

export default ImageGallery

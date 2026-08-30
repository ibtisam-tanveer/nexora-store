"use client"

import { useEffect, useState } from "react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Button, Heading, Text } from "@modules/common/components/ui"

const slides = [
  {
    eyebrow: "PTA approved",
    title: "Latest mobiles",
    body: "Official warranty smartphones. Pay by card or Cash on Delivery.",
    cta: "Shop mobiles",
    href: "/categories/mobiles",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Work and play",
    title: "Laptops in stock",
    body: "Student, office, and gaming laptops delivered across Pakistan.",
    cta: "Shop laptops",
    href: "/categories/laptops",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80",
  },
  {
    eyebrow: "Home",
    title: "Appliances that last",
    body: "ACs, fridges, and washers from trusted brands. Warranty included.",
    cta: "Shop appliances",
    href: "/categories/home-appliances",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=80",
  },
]

const HeroCarousel = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [])

  const slide = slides[index]

  return (
    <div className="bg-grey-5">
      <div className="content-container py-4 small:py-6">
        <div className="relative w-full overflow-hidden rounded-2xl bg-brand-900 text-white min-h-[300px] small:min-h-[400px]">
          {slides.map((item, i) => (
            <div
              key={item.title}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/80 to-brand-900/20" />
            </div>
          ))}

          <div className="relative z-10 flex flex-col justify-center gap-4 px-6 py-16 small:px-12 small:py-20 max-w-xl min-h-[300px] small:min-h-[400px]">
            <p className="text-xsmall-regular uppercase tracking-[0.2em] text-accent-300">
              {slide.eyebrow}
            </p>
            <Heading
              level="h1"
              className="text-3xl small:text-5xl leading-tight tracking-tight"
            >
              {slide.title}
            </Heading>
            <Text className="text-base-regular text-white/75 max-w-md">
              {slide.body}
            </Text>
            <LocalizedClientLink href={slide.href}>
              <Button variant="primary" size="large" className="rounded-full">
                {slide.cta}
              </Button>
            </LocalizedClientLink>
            <div
              className="flex items-center gap-2 mt-2"
              role="tablist"
              aria-label="Promotions"
            >
              {slides.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={item.title}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-8 bg-white" : "w-2 bg-white/35"
                  }`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroCarousel

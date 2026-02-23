"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

const collections = [
  {
    id: 1,
    title: "Divanlar",
    desc: "Zamonaviy va qulay divanlar kolleksiyasi",
    price: "$250 dan",
    image: "/images/collection-sofa.jpg",
  },
  {
    id: 2,
    title: "Stollar",
    desc: "Nafis va chidamli stollar",
    price: "$150 dan",
    image: "/images/collection-table.jpg",
  },
  {
    id: 3,
    title: "Kreslo va stullar",
    desc: "Qulay o'tirish uchun eng yaxshi tanlov",
    price: "$100 dan",
    image: "/images/collection-chair.jpg",
  },
  {
    id: 4,
    title: "Yotoq xona",
    desc: "Yotoq to'shaklari va karavatlar",
    price: "$400 dan",
    image: "/images/collection-bed.jpg",
  },
  {
    id: 5,
    title: "Javonlar",
    desc: "Saqlash uchun zamonaviy yechimlar",
    price: "$120 dan",
    image: "/images/collection-shelf.jpg",
  },
]

export function CollectionsSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 10)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener("scroll", checkScroll)
    checkScroll()
    return () => el.removeEventListener("scroll", checkScroll)
  }, [checkScroll])

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    const amount = dir === "left" ? -380 : 380
    el.scrollBy({ left: amount, behavior: "smooth" })
  }

  return (
    <section id="collections" className="py-24 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent mb-4">
              Kolleksiyalar
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Tanlangan mahsulotlar
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="h-11 w-11 rounded-xl border border-border bg-background flex items-center justify-center hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Chapga surish"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="h-11 w-11 rounded-xl border border-border bg-background flex items-center justify-center hover:bg-secondary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="O'ngga surish"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto px-6 snap-x snap-mandatory scrollbar-hide pb-4"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 1.5rem))",
        }}
      >
        {collections.map((item) => (
          <div
            key={item.id}
            className="group flex-shrink-0 w-[320px] sm:w-[350px] snap-start"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <button className="flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground">
                  Batafsil
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-4 px-1">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <span className="text-sm font-semibold text-accent">{item.price}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

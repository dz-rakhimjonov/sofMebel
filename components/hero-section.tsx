import { Search, ArrowRight, Truck, Headphones, ShieldCheck } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-living.jpg"
          alt="Zamonaviy yashash xonasi interieri"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 pt-32 pb-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30 px-4 py-1.5 mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-medium text-primary-foreground/90 tracking-wide uppercase">
              Premium mebel showroom
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight tracking-tight text-balance">
            Uyingizni qulay va{" "}
            <span className="italic text-accent">nafis</span> qiling
          </h1>

          <p className="mt-6 text-lg text-primary-foreground/70 leading-relaxed max-w-lg">
            Sof Mebel bilan zamonaviy va sifatli mebellar orqali uyingizga yangi hayot
            bag&#39;ishlang.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Mahsulot qidirish..."
                className="w-full rounded-xl bg-background/90 backdrop-blur-sm pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground border-0 outline-none focus:ring-2 focus:ring-accent/50"
              />
            </div>
            <a
              href="#collections"
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition-all duration-300 group"
            >
              Batafsil
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8 sm:gap-12">
            <div className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground">
                500+
              </span>
              <span className="text-sm text-primary-foreground/60 mt-0.5">Mahsulot</span>
            </div>
            <div className="h-10 w-px bg-primary-foreground/20" />
            <div className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground">
                24/7
              </span>
              <span className="text-sm text-primary-foreground/60 mt-0.5">
                Qo&#39;llab-quvvatlash
              </span>
            </div>
            <div className="h-10 w-px bg-primary-foreground/20" />
            <div className="flex flex-col">
              <span className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground">
                10 kun
              </span>
              <span className="text-sm text-primary-foreground/60 mt-0.5">
                O&#39;rtacha yetkazish
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="mx-auto max-w-7xl px-6 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Truck, label: "Bepul yetkazib berish", sub: "Toshkent bo'ylab" },
              { icon: Headphones, label: "24/7 qo'llab-quvvatlash", sub: "Doim aloqadamiz" },
              { icon: ShieldCheck, label: "2 yil kafolat", sub: "Barcha mahsulotlarga" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl bg-background/10 backdrop-blur-md border border-primary-foreground/10 px-5 py-4"
              >
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-primary-foreground">{item.label}</p>
                  <p className="text-xs text-primary-foreground/50">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
